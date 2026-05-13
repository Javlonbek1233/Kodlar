# Aegis Cyber Intelligence - Security Specification

## Data Invariants
- A `Threat` must have a valid `severity` enum value.
- An `Activity` log cannot be modified or deleted.
- Only admins (defined in `/admins/{userId}`) can modify `FirewallRule` or `Threat` records.
- Users can only read their own `Activity` logs, or admins can read everything.
- `Scan` results are readable by all authenticated users but only created by the system/admin.

## The "Dirty Dozen" Payloads (Red Team Test Cases)

1. **Identity Spoofing**: Attempt to create a `Threat` with `ownerId: "someone_else"`.
2. **State Shortcutting**: Attempt to update a `Threat` skipping the "Investigation" phase directly to "Resolved" without proper auth.
3. **Resource Poisoning**: Create a `Threat` with a 1MB string as the `target` ID.
4. **Immutable Breach**: Attempt to update `createdAt` on an existing `Scan`.
5. **PII Leak**: Authenticated user attempts to `get` the private admin profile.
6. **Query Scraping**: `list` threats without any filters, expecting the rules to block global reads.
7. **Phantom Injection**: Add a field `isVerified: true` to a `Scan` payload.
8. **Owner Escalation**: User `A` attempts to `delete` User `B`'s activity log.
9. **Role Hijacking**: User attempts to create a document in `/admins/` for themselves.
10. **Timestamp Fraud**: Sending a future `timestamp` in a `Scan` result instead of `request.time`.
11. **Type Confusion**: Sending `port: "80"` (string) instead of `80` (number) in `FirewallRule`.
12. **Orphaned Write**: Creating a `Scan` with a `projectId` that does not exist.

## Test Runner (Logic Verification)
A complete `firestore.rules.test.ts` (conceptual) will verify these blockages.
