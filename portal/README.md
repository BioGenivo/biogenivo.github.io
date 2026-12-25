# BioGenivo Institute pilot

This branch is a staged integration. The staging configuration uses a public key. Both /institute/ and /portal/ now use the authenticated student interface. The live site stays unchanged until approved deployment. Legacy links open the portal, with #verify and #catalogue handled directly. Practice code and notes stay in memory. Static lesson files are public once deployed, so access control covers student records and coursework submissions. The portal records nine written responses and a final report. It reuses the public practice exam, so treat it as an open-book pilot. A staff member must check all ten submissions before issuing a certificate of completion. No accreditation is implied.

## Staging

1. Use a dedicated Supabase test project with email authentication. The two migrations are already applied on biogenivo-institute. On a fresh project apply the files under supabase/migrations in timestamp order. Keep bg_rpc and bg_school outside the exposed schemas. Run tests/permissions.sql in the SQL editor on disposable staging only. Check assertions, rollback and security advisories before launch.
2. Enable signup and use an email code in both the sign-up confirmation and magic-link templates with the Supabase template variable `{{ .Token }}`. For learners outside the project team, configure a verified sender and SMTP. Configure abuse protection and limits. Do not use real learner data during testing.
3. Set portal/config.js to the project origin and its sb_publishable_ key only. Never add a secret, database password, personal access token or service key. Serve over HTTPS. Use an isolated staging origin before production. Browser tokens are in memory. Reloading requires signing in again with a password.
4. Sign in as the designated reviewer. In the SQL editor confirm the account's email and UUID from auth.users. A project owner can then run `insert into bg_school.staff(id) values ('REVIEWER-UUID');` with the verified UUID. No website user can assign staff privileges.
5. Run `node tests/portal.cjs`, `python tests/student.py institute/index.html` and `python tests/admin.py` from the repository root with Chromium and Playwright installed. Test real mail delivery, declined and suspended accounts, approval, saves across devices, module order, returns for revision, certificate issuance, anonymous lookup and revocation with separate test accounts. Review data retention, eligibility criteria, privacy, backups and staff access before onboarding students.

## Staff workflow

Review the Liberia declaration and county or diaspora connection. Use an agreed independent eligibility check before approval. The form cannot verify nationality. Avoid collecting identity documents through email. Use Administration to approve or decline, review coursework, request a revised report, issue or revoke. Suspension stops coursework. Revocation separately invalidates the public credential. A printed certificate includes a verification link. No public list of students is available.

## Limitations

Submitted responses for Modules 1–9 are frozen. The revision workflow reopens the final report. Reports are saved when the learner explicitly saves or submits. Older demo certificates and marks do not transfer. Pilot exams permit retries. No formal identity checks, proctoring or automated scientific review are implemented.

## Student access
Sign up verifies the email with a code before setting a password through Supabase Auth. Returning students use their password. Set or reset password requests a code for an existing account only. Do not enter any app password or mail credential. Administrators sign in with their designated email and password. Existing staff can use Set or reset password once to verify their email with a code and choose a password. Staff roles are assigned separately. The profile migration retains all existing applications. Existing students can add education details from My profile. The university is optional. Updating a profile never changes the eligibility decision, coursework or certificate. Deploy the updated forms together with the migration. Older standalone files lack the new application fields.
