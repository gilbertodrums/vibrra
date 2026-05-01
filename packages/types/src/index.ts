/**
 * User roles within the S,tton platform.
 * Each role determines access level and available actions.
 */
export type UserRole = "user" | "admin" | "super_admin";

/**
 * Availability states for users in a room lobby.
 * Controls the colored ring indicator around user avatars.
 */
export type AvailabilityState = "available" | "busy" | "occupied";

/**
 * Sub-states for users within a session context.
 */
export type SessionSubState = "idle" | "in_session" | "observing";

/**
 * Core user type representing an authenticated platform member.
 */
export interface User {
  readonly id: string;
  readonly username: string;
  readonly displayName: string;
  readonly email: string;
  readonly role: UserRole;
  readonly availability: AvailabilityState;
  readonly subState: SessionSubState;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}
