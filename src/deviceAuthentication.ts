/** Biometric class required by the app: strong is the default, weak is an explicit relaxation. */
export type DeviceBiometricSecurityLevel = 'strong' | 'weak';

/** Declarative app lock policy. Locking and unlocking behavior is executed by runtime packages. */
export interface AppLockPolicy {
  /** Nonnegative finite duration in milliseconds the app may stay in the background before locking. */
  readonly backgroundTimeoutMs?: number;
  /** Lock the app when it launches. Absent means no launch lock. */
  readonly launchLock?: boolean;
}

/**
 * Optional app-wide device authentication policy of an AppManifest.
 *
 * Configuring a feature never constitutes end-user opt-in. Manual locking and sensitive-action
 * reauthentication are runtime capabilities, not manifest expressions. Protected-session
 * persistence reuses the protected `AppManifest.localStores` consumer reference `authSession`.
 */
export interface DeviceAuthenticationPolicy {
  /** Launch lock and background timeout. Absent means the app is never locked by policy. */
  readonly appLock?: AppLockPolicy;
  /** Required biometric class. Absent means strong. */
  readonly biometricSecurityLevel?: DeviceBiometricSecurityLevel;
  /** Allow the device credential as fallback to biometrics. Absent means disabled. */
  readonly deviceCredentialFallback?: boolean;
  /** Explicit feature flag for protected-session support. Absent means disabled. */
  readonly protectedSession?: boolean;
}
