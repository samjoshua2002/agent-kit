# Authentication security

- Hash with `password_hash($p, PASSWORD_DEFAULT)`; verify with `password_verify`; call `password_needs_rehash` after a good sign-in.
- Same message for unknown user and wrong password ("Incorrect username or password"); do the hash check even when the user is missing to keep timing similar.
- **Rate limit** by IP and by username in a `login_attempts` table (sample: 5 failures per IP, 10 per username, 15-minute lock). Purge old rows.
- New accounts and resets are made from the **command line** (`php tools/admin-user.php <name>`), which prints a one-time temporary password and sets `must_change_password = 1`. No "forgot password" page unless e-mail delivery is set up and tested.
- Password rule for changes: at least 10 characters, not equal to the old one, not the username; show the rule before they type.
- Never log or echo a password. Never email a password.
- Every sign-in, failure, sign-out and password change goes to the activity log with IP.
