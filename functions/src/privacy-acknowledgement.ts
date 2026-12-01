export const PRIVACY_POLICY_VERSION = "2026-11-14.1";
export const PRIVACY_POLICY_SHA256 =
  "cc15a4719aa6607f2ad14d56828990c36bb3c8f3bef35da6410084b612682daa";
export const PRIVACY_POLICY_HASH = PRIVACY_POLICY_SHA256;

export type PrivacyAcknowledgement = {
  policyVersion: string;
  policyHash: string;
  locale: "ar" | "en" | "fr" | "es";
  actorType: "member" | "guest";
  appVersion: string;
};

/** Fail closed unless the client acknowledges the exact published policy revision. */
export function validatePrivacyAcknowledgement(
  input: Record<string, unknown>,
): PrivacyAcknowledgement {
  if (input.policyVersion !== PRIVACY_POLICY_VERSION) {
    throw new Error("PRIVACY_POLICY_VERSION_MISMATCH");
  }
  if (input.policyHash !== PRIVACY_POLICY_SHA256) {
    throw new Error("PRIVACY_POLICY_HASH_MISMATCH");
  }
  const locale = input.locale;
  if (locale !== "ar" && locale !== "en" && locale !== "fr" && locale !== "es") {
    throw new Error("PRIVACY_POLICY_LOCALE_INVALID");
  }
  if (input.actorType !== "member" && input.actorType !== "guest") {
    throw new Error("PRIVACY_POLICY_ACTOR_INVALID");
  }
  const appVersion = input.appVersion;
  if (typeof appVersion !== "string" || appVersion.trim().length < 1 ||
      appVersion.trim().length > 32 || !/^[A-Za-z0-9.+_-]+$/.test(appVersion)) {
    throw new Error("PRIVACY_POLICY_APP_VERSION_INVALID");
  }
  return {
    policyVersion: PRIVACY_POLICY_VERSION,
    policyHash: PRIVACY_POLICY_SHA256,
    locale,
    actorType: input.actorType as "member" | "guest",
    appVersion: appVersion.trim(),
  };
}
