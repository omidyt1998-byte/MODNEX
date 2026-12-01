# MODNEX Platform Identity, Moderation, and Translation

## Product boundary

MODNEX accounts are independent identities. The existing Modrinth OAuth integration remains available as a separate, optional connection for Modrinth-specific actions. Never use a Modrinth access token as a MODNEX session, and never write to, delete, or mutate a user's Modrinth account as part of MODNEX authentication.

The current frontend auth composable (`apps/frontend/src/composables/auth.ts`) calls the configured Modrinth/Labrinth API. The existing Google button in the current sign-up UI also uses that OAuth flow. It must not be relabeled as MODNEX Google sign-in. A separate MODNEX auth namespace and session store are required before the new Google button can be enabled.

## MODNEX identity model

Create separate persistence objects with no foreign keys to Modrinth's `users` or `sessions` tables:

- `modnex_users`: internal UUID, normalized unique email, email verification timestamp, display name, avatar URL, password hash (nullable for Google-only accounts), role, created/updated timestamps.
- `modnex_sessions`: session ID, user UUID, hashed opaque token, created/expiry/revocation timestamps, last-used metadata.
- `modnex_oauth_states`: short-lived, single-use OAuth state/PKCE verifier records.
- `modnex_moderator_invites`: normalized invited email, inviter MODNEX user UUID, created/expiry/revocation/accepted timestamps.

Use Argon2id for password hashes, cryptographically random opaque sessions, store only token hashes, rate-limit login/register/invite endpoints, and use secure HttpOnly cookies for browser sessions. Never expose password hashes, OAuth secrets, or session tokens to the client.

## Roles and bootstrap administrator

The initial Super Admin is configured server-side with `MODNEX_ADMIN_EMAIL=omid.yt.1998@gmail.com`. Compare a normalized, verified email on the server. Do not trust a role supplied by the browser and do not provide a public role-edit endpoint.

Roles are `user`, `moderator`, and `admin`. Moderator invitations are created/revoked only by an authenticated MODNEX admin. A matching invite grants moderator access only after the invited address is verified through MODNEX email verification or Google's verified-email claim. Invites are auditable and single-use; admins can revoke them. Moderator access is distinct from administrator access.

## Google sign-in

Google sign-in must use a dedicated MODNEX OAuth client and the MODNEX callback URL. It must not call the existing Modrinth `/auth/init` endpoint. Validate OAuth state, exchange the code server-side, fetch the Google user profile from Google's userinfo endpoint, require `email_verified=true`, and create or locate a MODNEX user by normalized email. Never accept an email supplied only by the browser.

Server environment required:
- `MODNEX_GOOGLE_CLIENT_ID`
- `MODNEX_GOOGLE_CLIENT_SECRET`
- `MODNEX_GOOGLE_REDIRECT_URI`
- `MODNEX_SESSION_SECRET`
- `MODNEX_ADMIN_EMAIL`

Google OAuth client secret and session secret must be configured in the deployment's secret manager, not committed to Git or pasted into chat. Until the credentials are configured and callback URL is registered in Google Cloud Console, the UI must show Google sign-in as unavailable rather than pretending it works.

## Admin and moderator experience

The MODNEX Admin area needs a dedicated Team / Moderators section:
- invite by email;
- list pending, accepted, expired, and revoked invitations;
- revoke an invitation;
- show invitation date and inviter;
- show active moderator accounts and allow admin-only removal of moderator role;
- record an audit event for every invite/revoke/role change.

The Moderator panel is separate and grants access only when the server-side MODNEX session reports `moderator` or `admin`. The review queue should show submitted MODNEX projects and review actions. Do not reuse Modrinth staff roles as MODNEX roles.

## Persian translation experience

On a project page whose primary description language is not Persian, show a dismissible prompt offering: “این صفحه به فارسی ترجمه شود؟”. Provide:
- translate / show original toggle;
- clear indication that the text is machine-translated;
- preserve Markdown structure and links;
- cache translations by project/version/body hash and target locale;
- never overwrite the creator's original description;
- gracefully fall back to original content when translation is unavailable.

Translation must be performed server-side through a configured provider so API keys are never shipped to the browser. Initial target locale is `fa-IR`. Suggested deployment settings:
- `MODNEX_TRANSLATION_PROVIDER`
- `MODNEX_TRANSLATION_API_KEY`
- `MODNEX_TRANSLATION_API_URL`

## Delivery order

1. Implement isolated MODNEX user/session schema and auth endpoints.
2. Implement Google OIDC for MODNEX using the dedicated credentials above; keep Modrinth OAuth untouched and optional.
3. Add admin bootstrap authorization and moderator invitation lifecycle with audit logging.
4. Add protected Moderator dashboard and project review queue.
5. Add Persian translation service, cache, and project-page prompt.
6. Run Rust tests, SQL migration checks, frontend lint/type checks, and end-to-end auth/role tests before enabling the new entry points in production.

## Non-negotiable safety checks

- No changes to the `main` branch as part of this work.
- No Modrinth account mutations or credential reuse.
- No client-side-only admin/moderator checks.
- No Google login button that silently authenticates against Modrinth.
- No translation that replaces or modifies creator-authored source text.
