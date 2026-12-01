# Super Owner Lock Charter — X-MOOD PLATFORM (المنصة الرئيسية | Core Platform)
- Official Brand Identity: `X-MOOD PLATFORM`
- Repository: `https://github.com/productionhome2022-hash/x-mood-platform`
- Repository Role: المنصة الرئيسية | Core Platform
- Single Active Branch: `main`
- Exclusive Authority: Super Owner Personal Authorization Only
- Updated Timestamp: 2026-12-01 03:31:38 UTC

## Governance Mandates & Amendments
1. **Single Branch Only (`main`):** Creating, cloning, checking out, or activating ANY branch other than `main` — for development, build, testing, bug fixes, review, or any other purpose — is strictly forbidden without explicit prior personal authorization from the Super Owner across GitHub, Gemini, Gemini CLI, ChatGPT, Bing AI, Termux, and all tools/agents.
2. **Cloud, Production & Billing Lock:** Any deployment, production release, hosting/DNS modification, or billing/paid provisioning action across Firebase, Google Cloud, Cloudflare, or any other cloud provider is strictly forbidden without explicit personal authorization from the Super Owner.
3. **Legacy Brand Ban & Immediate Replacement:** Any use of, reference to, or work containing the legacy platform name is strictly forbidden across modifiable code, UI, docs, contracts, comments, and configs, and must be immediately replaced with `X-MOOD PLATFORM` (excluding immutable post-creation cloud identifiers).
4. **English-Only Code Rule (Extreme-Necessity Arabic UI Localization Exception Only):** All source code, application logic, identifiers, file names, paths, and technical comments must be written in English only, with an exception solely under extreme necessity for Arabic user-interface localization when users select Arabic.
5. **Mandatory Dual Reports (Core Platform + Simulation Lab):** For every development task, build, code edit, general fix, update, tooling/environment setup, or documentation change, full detailed reports must always be generated and delivered as two separate copies: one to `x-mood-platform` (`main`) and one to `x-mood-5000-simulation-lab` (`main`), binding all developers and tools.

## Attached Termux & Environment Tooling Inventory
```text
==========================================================
1. TERMUX NATIVE ENVIRONMENT — SYSTEM & CLI TOOLS
==========================================================
Host / Kernel: Linux localhost 5.10.237-android12-9-00014-gf82f7360927e-ab14119954 #1 SMP PREEMPT Wed Sep 17 09:13:52 UTC 2025 aarch64 Android
Termux Prefix: /data/data/com.termux/files/usr
Shell: /data/data/com.termux/files/usr/bin/bash

--- Key CLI & Development Commands (Termux Native) ---
  [OK] bash -> /data/data/com.termux/files/usr/bin/bash | GNU bash, version 5.3.20(1)-release (aarch64-unknown-linux-android)
  [NO] zsh
  [NO] fish
  [OK] tmux -> /data/data/com.termux/files/usr/bin/tmux | version N/A
  [OK] git -> /data/data/com.termux/files/usr/bin/git | git version 2.56.1
  [OK] gh -> /data/data/com.termux/files/usr/bin/gh | gh version 2.106.0
  [OK] rg -> /data/data/com.termux/files/usr/bin/rg | ripgrep 16.0.0
  [OK] sd -> /data/data/com.termux/files/usr/bin/sd | sd 1.0.0
  [OK] jq -> /data/data/com.termux/files/usr/bin/jq | jq-1.8.2
  [NO] fzf
  [NO] bat
  [OK] fd -> /data/data/com.termux/files/usr/bin/fd | fd 10.5.2
  [NO] eza
  [OK] curl -> /data/data/com.termux/files/usr/bin/curl | curl 8.23.0 (aarch64-unknown-linux-android) libcurl/8.23.0 OpenSSL/3.6.5 zlib/1.4 libssh2/1.11.1 nghttp2/1.71.0 ngtcp2/1.26.0 nghttp3/1.19.0
  [OK] wget -> /data/data/com.termux/files/usr/bin/wget | GNU Wget 1.25.0 built on linux-android.
  [NO] aria2c
  [NO] rsync
  [OK] ssh -> /data/data/com.termux/files/usr/bin/ssh | version N/A
  [OK] scp -> /data/data/com.termux/files/usr/bin/scp | version N/A
  [OK] python3 -> /data/data/com.termux/files/usr/bin/python3 | Python 3.14.10
  [OK] pip -> /data/data/com.termux/files/usr/bin/pip | pip 26.3 from /data/data/com.termux/files/usr/lib/python3.14/site-packages/pip (python 3.14)
  [NO] pipx
  [NO] uv
  [OK] node -> /data/data/com.termux/files/usr/bin/node | v24.22.3
  [OK] npm -> /data/data/com.termux/files/usr/bin/npm | 12.2.3
  [OK] npx -> /data/data/com.termux/files/usr/bin/npx | 12.2.3
  [NO] pnpm
  [NO] yarn
  [NO] dart
  [NO] flutter
  [OK] firebase -> /data/data/com.termux/files/usr/bin/firebase | 15.37.0
  [OK] gcloud -> /data/data/com.termux/files/home/google-cloud-sdk/bin/gcloud | Google Cloud SDK 594.0.1
  [OK] wrangler -> /data/data/com.termux/files/usr/bin/wrangler | version N/A
  [OK] make -> /data/data/com.termux/files/usr/bin/make | GNU Make 4.4.1
  [OK] cmake -> /data/data/com.termux/files/usr/bin/cmake | cmake version 4.5.1
  [OK] gcc -> /data/data/com.termux/files/usr/bin/gcc | clang version 21.1.8
  [OK] clang -> /data/data/com.termux/files/usr/bin/clang | clang version 21.1.8
  [OK] rustc -> /data/data/com.termux/files/usr/bin/rustc | rustc 1.100.0 (0ef1bc386 2026-11-09) (built from a source tarball)
  [OK] cargo -> /data/data/com.termux/files/usr/bin/cargo | cargo 1.100.0 (3acc79c0c 2026-11-05) (built from a source tarball)
  [NO] go
  [NO] php
  [NO] java
  [NO] sqlite3

--- Installed Termux Packages (pkg list-installed) ---
Listing...
age/stable,now 1:1.3.2-1 aarch64 [installed]
apt/stable,now 2.8.4 aarch64 [installed]
attr/stable,now 2.6.0 aarch64 [installed,automatic]
bash/stable,now 5.3.20 aarch64 [installed]
binutils/stable,now 2.47 aarch64 [installed]
brotli/stable,now 1.2.1 aarch64 [installed,automatic]
bzip2/stable,now 1.0.8-8 aarch64 [installed]
c-ares/stable,now 1.34.9 aarch64 [installed,automatic]
ca-certificates/stable,now 1:2026.11.05-1 all [installed]
clang/stable,now 21.1.8-3 aarch64 [installed]
cloudflared/stable,now 2026.11.2 aarch64 [installed]
cmake/stable,now 4.5.1 aarch64 [installed]
command-not-found/stable,now 3.5.0-22 aarch64 [installed]
coreutils/stable,now 9.12 aarch64 [installed]
curl/stable,now 8.23.0 aarch64 [installed]
dash/stable,now 0.5.13.6 aarch64 [installed]
debianutils/stable,now 5.24 aarch64 [installed]
dialog/stable,now 1.3-20260721-0 aarch64 [installed]
diffutils/stable,now 3.12-2 aarch64 [installed]
dos2unix/stable,now 7.5.7 aarch64 [installed]
dpkg/stable,now 1.22.6-5 aarch64 [installed]
ed/stable,now 1.22.6 aarch64 [installed]
fd/stable,now 10.5.2 aarch64 [installed]
findutils/stable,now 4.11.0 aarch64 [installed]
gawk/stable,now 5.4.2 aarch64 [installed]
gdbm/stable,now 1.26-1 aarch64 [installed,automatic]
gh/stable,now 2.106.0 aarch64 [installed]
git-lfs/stable,now 3.8.1 aarch64 [installed]
git/stable,now 2.56.1 aarch64 [installed]
gitleaks/stable,now 8.30.1-2 aarch64 [installed]
glib/stable,now 2.90.2 aarch64 [installed,automatic]
gpgv/stable,now 2.5.24 aarch64 [installed]
grep/stable,now 3.12-3 aarch64 [installed]
gzip/stable,now 1.15 aarch64 [installed]
htop/stable,now 3.5.3 aarch64 [installed]
inetutils/stable,now 2.8-1 aarch64 [installed]
jq/stable,now 1.8.2 aarch64 [installed]
jsoncpp/stable,now 1.9.8 aarch64 [installed,automatic]
krb5/stable,now 1.22.3 aarch64 [installed,automatic]
ldns/stable,now 1.9.2 aarch64 [installed,automatic]
less/stable,now 710 aarch64 [installed]
libacl/stable,now 2.4.0 aarch64 [installed,automatic]
libandroid-execinfo/stable,now 0.1-3 aarch64 [installed,automatic]
libandroid-glob/stable,now 0.6-3 aarch64 [installed]
libandroid-posix-semaphore/stable,now 0.1-4 aarch64 [installed,automatic]
libandroid-selinux/stable,now 14.0.0.11-2 aarch64 [installed]
libandroid-shmem/stable,now 0.7 aarch64 [installed,automatic]
libandroid-spawn/stable,now 0.3 aarch64 [installed,automatic]
libandroid-support/stable,now 29-1 aarch64 [installed]
libandroid-utimes/stable,now 0.4 aarch64 [installed,automatic]
libarchive/stable,now 3.8.11 aarch64 [installed,automatic]
libassuan/stable,now 3.0.2-1 aarch64 [installed]
libbz2/stable,now 1.0.8-8 aarch64 [installed]
libc++/stable,now 30 aarch64 [installed]
libcap-ng/stable,now 2:0.9.6 aarch64 [installed]
libcompiler-rt/stable,now 21.1.8-3 aarch64 [installed,automatic]
libcrypt/stable,now 0.2-6 aarch64 [installed,automatic]
libcurl/stable,now 8.23.0 aarch64 [installed]
libdb/stable,now 18.1.40-6 aarch64 [installed,automatic]
libedit/stable,now 20260512-3.1-0 aarch64 [installed,automatic]
libevent/stable,now 2.1.13 aarch64 [installed]
libexpat/stable,now 2.11.0 aarch64 [installed,automatic]
libffi/stable,now 3.8.2 aarch64 [installed,automatic]
libgcrypt/stable,now 1.12.4 aarch64 [installed]
libgmp/stable,now 6.3.0-2 aarch64 [installed]
libgnutls/stable,now 3.8.14 aarch64 [installed]
libgpg-error/stable,now 1.61 aarch64 [installed]
libiconv/stable,now 1.19.1 aarch64 [installed]
libicu/stable,now 79.1 aarch64 [installed,automatic]
libidn2/stable,now 2.3.8-1 aarch64 [installed]
libllvm/stable,now 21.1.8-3 aarch64 [installed,automatic]
liblz4/stable,now 1.11.1 aarch64 [installed]
liblzma/stable,now 5.8.4 aarch64 [installed]
libmagic/stable,now 5.48-3 aarch64 [installed,automatic]
libmd/stable,now 1.3.0 aarch64 [installed]
libmpfr/stable,now 4.2.2 aarch64 [installed]
libnettle/stable,now 4.0+really3.10.2 aarch64 [installed]
libnghttp2/stable,now 1.71.0 aarch64 [installed]
libnghttp3/stable,now 1.19.0 aarch64 [installed]
libngtcp2/stable,now 1.26.0 aarch64 [installed,automatic]
libnpth/stable,now 1.8 aarch64 [installed]
libresolv-wrapper/stable,now 1.1.8 aarch64 [installed,automatic]
libsmartcols/stable,now 2.42.4 aarch64 [installed]
libsqlite/stable,now 3.54.1-2 aarch64 [installed,automatic]
libssh2/stable,now 1.11.1-2 aarch64 [installed]
libtalloc/stable,now 2.5.0 aarch64 [installed,automatic]
libtasn1/stable,now 4.21.0 aarch64 [installed,automatic]
libtirpc/stable,now 1.3.8 aarch64 [installed]
libunbound/stable,now 1.26.2 aarch64 [installed]
libunistring/stable,now 1.5 aarch64 [installed]
libuuid/stable,now 2.42.4 aarch64 [installed,automatic]
libuv/stable,now 1.53.0 aarch64 [installed,automatic]
libxml2/stable,now 2.15.4-1 aarch64 [installed,automatic]
lld/stable,now 21.1.8-3 aarch64 [installed,automatic]
llvm/stable,now 21.1.8-3 aarch64 [installed,automatic]
lsof/stable,now 4.99.7 aarch64 [installed]
lz4/stable,now 1.11.1 aarch64 [installed,automatic]
make/stable,now 4.4.1-1 aarch64 [installed]
nano/stable,now 9.3 aarch64 [installed]
ncurses-ui-libs/stable,now 6.6.20260307+really6.5.20250830 aarch64 [installed,automatic]
ncurses/stable,now 6.6.20260307+really6.5.20250830 aarch64 [installed]
ndk-sysroot/stable,now 30 aarch64 [installed,automatic]
net-tools/stable,now 2.10.0-2 aarch64 [installed]
nodejs-lts/stable,now 24.22.3 aarch64 [installed]
npm/stable,now 12.2.3 all [installed,automatic]
oniguruma/stable,now 6.9.10-1 aarch64 [installed,automatic]
openssh-sftp-server/stable,now 10.6p2 aarch64 [installed,automatic]
openssh/stable,now 10.6p2 aarch64 [installed]
openssl-tool/stable,now 1:3.6.5 aarch64 [installed]
openssl/stable,now 1:3.6.5 aarch64 [installed]
p11-kit/stable,now 0.26.6 aarch64 [installed,automatic]
patch/stable,now 2.8.1 aarch64 [installed]
pcre2/stable,now 10.49 aarch64 [installed]
pkg-config/stable,now 0.29.2-3 aarch64 [installed]
procps/stable,now 4.0.7-2 aarch64 [installed]
proot-distro/stable,now 5.10.3 all [installed]
proot/stable,now 5.1.107.102 aarch64 [installed,automatic]
psmisc/stable,now 23.7-1 aarch64 [installed]
python-ensurepip-wheels/stable,now 3.14.10-1 all [installed,automatic]
python-pip/stable,now 26.3-1 all [installed]
python/stable,now 3.14.10-1 aarch64 [installed]
rclone/stable,now 1.76.0 aarch64 [installed]
readline/stable,now 8.3.6 aarch64 [installed]
resolv-conf/stable,now 1.3 aarch64 [installed]
rhash/stable,now 1.4.6-1 aarch64 [installed,automatic]
ripgrep/stable,now 16.0.0 aarch64 [installed]
rust-std-aarch64-linux-android/now 1.100.0-1 aarch64 [installed,upgradable to: 1.100.1]
rust/now 1.100.0-1 aarch64 [installed,upgradable to: 1.100.1]
sd/stable,now 1.1.0 aarch64 [installed]
sed/stable,now 4.10 aarch64 [installed]
shellcheck/stable,now 0.11.0-3 aarch64 [installed]
sops/stable,now 3.13.3-1 aarch64 [installed]
tar/stable,now 1.35-3 aarch64 [installed]
termux-am-socket/stable,now 1.5.0-1 aarch64 [installed]
termux-am/stable,now 0.8.1 all [installed]
termux-api/stable,now 0.60.1 aarch64 [installed]
termux-auth/stable,now 1.5.0-1 aarch64 [installed,automatic]
termux-core/stable,now 0.4.0-1 aarch64 [installed]
termux-exec/stable,now 1:2.5.0-1 aarch64 [installed]
termux-keyring/stable,now 3.14 all [installed]
termux-licenses/stable,now 2.2 all [installed]
termux-tools/stable,now 1.46.0+really1.45.0-1 aarch64 [installed]
tmux/stable,now 3.8 aarch64 [installed]
tree/stable,now 2.3.2 aarch64 [installed]
unzip/stable,now 6.0-11 aarch64 [installed]
utf8proc/stable,now 2.12.0 aarch64 [installed,automatic]
util-linux/stable,now 2.42.4 aarch64 [installed]
wget/stable,now 1.25.0-1 aarch64 [installed]
xxhash/stable,now 0.8.4 aarch64 [installed]
xz-utils/stable,now 5.8.4 aarch64 [installed]
yq/stable,now 4.54.3 aarch64 [installed]
zip/stable,now 3.0-7 aarch64 [installed]
zlib/stable,now 1.4 aarch64 [installed]
zstd/stable,now 1.6.0 aarch64 [installed]

==========================================================
2. UBUNTU ENVIRONMENT DETECTION & FULL TOOLING AUDIT
==========================================================
--- proot-distro installed distributions ---
  No Ubuntu rootfs/distribution detected on this device yet.

<<<<<<< HEAD
### 3. حظر مطلق لاستخدام أو الإشارة إلى الاسم القديم والإلزام بالاستبدال الفوري
- يُحظر ويُمنع منعاً باتاً استخدام أو كتابة أو الإشارة إلى أي صيغة من صيغ الاسم القديم للمنصة في أي كود، أو واجهة، أو وثيقة، أو عقد، أو تعليق، أو ملف إعدادات، أو مخرجات أي أداة أو مساعد ذكي.
- الهوية المعتمدة والوحيدة في جميع الأماكن هي: **`X-MOOD PLATFORM`**.
- في حال العثور على الاسم القديم في أي موقع أو ملف أو إعداد قابل للتعديل، يجب تغييره واستبداله فوراً بالاسم الحديث **`X-MOOD PLATFORM`** دون تأخير (باستثناء المعرّفات السحابية التقنية الثابتة التي تمنع المنصة السحابية تغييرها بعد الإنشاء).

### 4. حظر كتابة الكود والتطبيقات بغير اللغة الإنجليزية (مع استثناء تعريب الواجهات عند الضرورة القصوى)
- يُمنع ويُحظر كتابة أي كود برمجي، أو منطق تطبيق، أو معرّفات، أو دوال، أو متغيرات، أو أسماء ملفات، أو مسارات، أو تعليقات تقنية بأي لغة غير **اللغة الإنجليزية**.
- يُستثنى من ذلك حصراً **حالة الضرورة القصوى** المتعلقة بالواجهات الخاصة بالمستخدمين (UI / Localization) للذين يرغبون في اختيار اللغة العربية لتعريب واجهاتهم.

---

## Section Two: In English (English Governance Mandate)

### 1. Absolute Ban on Creating or Activating Any Secondary Branch
- Creating, cloning, checking out, or activating **any branch other than `main`** — for development, building, testing, bug fixes, code review, or any other purpose whatsoever — is **strictly and permanently forbidden under all circumstances** unless explicitly authorized in advance by the Super Owner.
- This absolute mandate binds all tools, platforms, AI agents, scripts, and engineering teams without exception, including: **GitHub, Gemini, Gemini CLI, ChatGPT, Bing AI, Termux**, and any other automated or manual system.

### 2. Absolute Lock on Cloud Deployment, Production & Billing
- Any deployment, production release, hosting/DNS modification, or billing/paid provisioning action across **Firebase, Google Cloud, Cloudflare**, or any other cloud provider is **strictly and permanently forbidden** without explicit personal authorization from the Super Owner.
- All operations on `main` remain strictly restricted to local code development, building, bug fixing, and verification until explicit Super Owner approval is granted.

### 3. Absolute Ban on Legacy Platform Name & Mandatory Immediate Replacement
- Any use of, reference to, or work containing any spelling or variant of the legacy platform name is **strictly forbidden** across all source code, user interfaces, documentation, contracts, comments, configuration files, and AI/tool outputs.
- The sole and exclusive official brand identity everywhere is: **`X-MOOD PLATFORM`**.
- Whenever the legacy platform name is detected in any modifiable file, setting, or location, it must be **immediately replaced** with **`X-MOOD PLATFORM`** without delay (excluding immutable cloud infrastructure IDs locked by the cloud provider after creation).

### 4. English-Only Code & Application Mandate (Extreme-Necessity Arabic UI Localization Exception Only)
- Writing any source code, application logic, identifiers, functions, variables, file names, paths, or technical comments in any language other than **English** is **strictly forbidden**.
- The sole exception is **extreme necessity** for user-facing interfaces (UI / localization) serving users who choose Arabic to localize their interfaces.


## 5. Mandatory Dual-Repository Reporting

- All operational, engineering, repair, validation, audit, phase, milestone, and completion reports MUST be stored only in `docs/reports/` in each repository.
- Every report MUST be committed to both `productionhome2022-hash/x-mood-platform/docs/reports/` and `productionhome2022-hash/x-mood-5000-simulation-lab/docs/reports/`, using the same filename and byte-for-byte identical content, even when the work concerns only one repository.
- Maintain matching `docs/reports/INDEX.md` files in both repositories. A report is not complete until both copies and both indexes are read back and verified.
- This requirement binds every human developer, AI agent, assistant, CLI, script, workflow, automation, and external tool, including Termux, Gemini, Gemini CLI, ChatGPT, and GitHub Actions. No alternate report location is permitted.
- Use `docs/governance/DUAL_REPOSITORY_REPORTING_POLICY.md` as the detailed report schema and evidence standard. This reporting rule does not override branch, production, billing, security, or simulation restrictions.
=======
==========================================================
SAVED FULL AUDIT TO: /data/data/com.termux/files/home/termux_and_ubuntu_tools_audit.txt
==========================================================
```
>>>>>>> b8b86da6 (docs(governance-reports): push updated Super Owner charter and Termux tools audit report on main)
