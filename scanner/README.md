# X-Mood-Platform private media scanner gateway

This service is the isolated scanning worker called by the Firebase Functions dispatcher. It is not deployed automatically by the Flutter/Firebase Hosting workflow.

## Reproducible dependency installation

- `package-lock.json` is committed and is the dependency source for both CI and the container image.
- Use `npm ci` for local installs; the Dockerfile uses `npm ci --omit=dev`.
- When changing scanner dependencies, update `package.json` and `package-lock.json` together, then verify `npm ci`, `npm audit`, and `npm test` before committing.
- Keep the Google Storage client on its declared compatible dependency tree. The scanner retains `gaxios@6.7.1` for the v7 Storage client and pins `uuid@11.1.1` for the patched UUID implementation; do not replace the gaxios 6.x dependency with a 7.x major override.

## Security model

- Cloud Run must be deployed with IAM authentication enabled (no unauthenticated invoker). Firebase Functions obtains a Google-signed identity token for the Cloud Run service audience; Cloud Run IAM validates it before the request reaches this container. The container also requires a separate high-entropy `x-x-mood-platform-scanner-token` (minimum 32 bytes).
- Request validation binds a UUID media ID, exact quarantine object path, generation, provider and a Google Cloud Storage HTTPS signed-read URL. Redirects and non-GCS hosts are rejected.
- Downloads are bounded to 25 MiB and streamed to a private temporary file. The signed URL, token and file contents are never written to logs.
- ClamAV runs with explicit archive recursion, file-count, scan-size and file-size limits. Any timeout, parser limit, incomplete scan or scanner error is a failure, never a clean verdict.
- A clean raster image is decoded and re-encoded by Sharp into a bounded WebP derivative under `processed/{uid}/{mediaId}/preview.webp`. Original media remains quarantined.
- The service returns a signed HMAC-SHA256 callback bound to the original SHA-256 and exact Storage generation. Firebase Functions independently rereads and hashes the original and verifies the derivative before marking the raster preview eligible.
- Clean non-image media is routed through the implemented type-aware FFmpeg/PDF processing pipeline. Audio is probed before transcoding and chat/room audio longer than 60 seconds is rejected; GIF duration/frame/complexity, video duration/size, and PDF page/size limits are enforced before a provenance-bound derivative is made available. Until the exact safe derivative is verified and approved by the Firebase callback, the original remains quarantined and is not member-accessible.

## Required runtime configuration

Set these as Cloud Run secrets/environment values; never commit them:

- `SCANNER_API_TOKEN`: same value as Firebase secret `x_mood_MEDIA_SCANNER_API_TOKEN`, at least 32 random bytes.
- `SCANNER_HMAC_SECRET`: same value as Firebase secret `x_mood_MEDIA_SCANNER_HMAC_SECRET`, at least 32 random bytes.
- `SCANNER_CALLBACK_URL`: HTTPS URL of the deployed `receiveMediaScanVerdict` function.
- `SCANNER_PROVIDER`: same as Firebase parameter `x_mood_MEDIA_SCANNER_PROVIDER` (default `clamav-x-mood-platform-gateway`).
- `GCS_BUCKET`: exact quarantine bucket name.

The Cloud Run runtime service account needs object-create permission for the `processed/` prefix (or a custom role scoped to the bucket). It does not need bucket-wide admin or permission to change bucket IAM. Firebase Functions needs to read the scanner URL/API token configuration and sign generation-pinned read URLs.

## Deployment sequence (non-production only)

1. Create a dedicated non-production Firebase/GCS project and bucket with uniform bucket-level access and public access prevention. Do not enable soft-delete retention, bucket retention policies/locks, object holds, replication or backup copies for chat-media payloads. Object versioning may be enabled for the test only if the exact-generation purge test proves every noncurrent generation can be permanently deleted.
2. Configure the Firebase Functions secrets and string parameters:
   - `x_mood_MEDIA_SCANNER_API_TOKEN`
   - `x_mood_MEDIA_SCANNER_HMAC_SECRET`
   - `x_mood_MEDIA_SCANNER_URL`
   - `x_mood_MEDIA_SCANNER_CALLBACK_URL`
   - `x_mood_MEDIA_SCANNER_PROVIDER`
3. Build and deploy this container to Cloud Run in the same approved region. Set `SCANNER_API_TOKEN`, `SCANNER_HMAC_SECRET`, `SCANNER_CALLBACK_URL`, `SCANNER_PROVIDER`, and `GCS_BUCKET` from Secret Manager/config. Use a dedicated service account, grant `roles/run.invoker` to the Firebase Functions runtime service account, grant only storage object-create and object-get permissions scoped to the `processed/` derivative prefix, use no service-account keys, expose no shell/debug endpoints, and restrict egress where practical.
4. Configure Firebase Functions scanner URL and secrets to match the deployed service.
5. Test clean EICAR-free sample images, the standard EICAR test string in a supported container (must be rejected), malformed images, oversized objects, expired signed URLs, generation mismatch, bad HMAC, stale callback, duplicate callback, scanner timeout and Cloud Run restart/retry in non-production.
6. Run `functions/scripts/test-retention-storage.cjs` with `x_mood_RETENTION_GCS_TEST=1` against the dedicated non-production bucket. It refuses buckets with soft-delete retention or a retention policy and verifies deletion of every visible generation. This test is separate from `functions/scripts/test-signed-urls-http.cjs`.
7. Keep non-image delivery fail-closed unless the exact derivative pipeline version, object generation, SHA-256 and callback approval all match. Run the scanner processor integration suite in the approved non-production runtime before any environment rollout.

The service has not been deployed or connected in any Firebase environment merely by adding these source files. A green scanner image build/EICAR CI job is not proof of a live Cloud Run service or a configured bucket. Firestore PITR and scheduled backups/exports must also be disabled or proven to expire chat text within the seven-day limit. A successful CI build is not evidence that the malware signatures are current or that a live scanner is running.

## Active scanner implementation boundary

The supported container runtime is `start.sh` launching `server.js`; the Dockerfile packages this path and the CI tests the CommonJS scanner, its security helpers, and media processors. The active gateway uses the server-side JSON request contract, downloads the source object itself, verifies its hash, rejects stale signature databases at the 36-hour policy boundary, runs `clamscan`, creates safe derivatives, and sends the authenticated verdict callback. It does not use a clamd socket.

The separate `server.mjs`, `entrypoint.sh`, `clamd.conf`, `freshclam.conf`, and `test/server.test.mjs` files belonged to the older clamd-based gateway rejected in the historical PR #25 integration review. That alternative used a looser signature-age default and was not wired into the current Dockerfile, package scripts, or validation workflow. Those unused files have been removed so there is one scanner implementation rather than two divergent paths.

The CI image currently installs ClamAV 1.4.6, while FreshClam reports 1.4.7 as the recommended version. The scanner image build and EICAR detection test passed on Validate run 46462811423, but the engine patch upgrade remains open until a compatible pinned image/package is built and tested. This note does not authorize or imply a production deployment.
