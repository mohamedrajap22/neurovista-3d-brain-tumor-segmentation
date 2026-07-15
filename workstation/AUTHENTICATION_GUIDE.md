# NeuroVista Authentication and Role Access

## Authentication design

- Passwords are stored as salted `scrypt` hashes. Plain-text passwords are never written to SQLite.
- Successful login creates a signed JWT stored in an HTTP-only, `SameSite=Lax` cookie.
- The default session duration is 480 minutes and can be changed with `NEUROVISTA_TOKEN_MINUTES`.
- Every protected backend endpoint reads the authenticated account from the signed session.
- Navigation filtering is only a usability layer; the backend independently returns `403 Forbidden` for unauthorised actions.
- Login attempts, account changes, case creation, clinical reviews and deletion are recorded in the security audit.

## First-run demonstration accounts

| Role | Email | Password |
|---|---|---|
| Administrator | `admin@neurovista.local` | `Admin123!` |
| Radiologist | `radiologist@neurovista.local` | `Radio123!` |
| Doctor / Surgeon | `doctor@neurovista.local` | `Doctor123!` |
| Researcher / Student | `researcher@neurovista.local` | `Research123!` |

The accounts are inserted only when their email does not already exist. Restarting the application does not overwrite a password changed through the Administrator interface.

## Permissions matrix

| Capability | Administrator | Radiologist | Doctor / Surgeon | Researcher / Student |
|---|:---:|:---:|:---:|:---:|
| Sign in and view model card | Yes | Yes | Yes | Yes |
| Upload MRI modalities | Yes | Yes | No | No |
| Start ONNX inference | Yes | Yes | No | No |
| View cases | All | Own cases | Completed cases | Aggregate completed metrics |
| Open 2D/3D case viewer | Yes | Own cases | Completed cases | No |
| Save clinical review | Yes | Own cases | Completed cases | No |
| Download case artifacts | Yes | Own cases | Completed cases | No |
| Delete cases | Yes | Own cases | No | No |
| Manage accounts and roles | Yes | No | No | No |
| View security and processing audit | Yes | No | No | No |

## Creating a real user

1. Sign in as Administrator.
2. Open **User management**.
3. Enter the person's full name, email, temporary password and role.
4. Create the account and give the credentials to the authorised user privately.
5. The Administrator can later reset the password or disable the account.

## Changing the local defaults

Set environment variables before starting `run.py`:

```text
NEUROVISTA_SECRET_KEY=<long-random-secret>
NEUROVISTA_TOKEN_MINUTES=480
NEUROVISTA_SECURE_COOKIES=0
NEUROVISTA_ADMIN_EMAIL=admin@example.org
NEUROVISTA_ADMIN_PASSWORD=<strong-password>
NEUROVISTA_RADIOLOGIST_EMAIL=radiologist@example.org
NEUROVISTA_RADIOLOGIST_PASSWORD=<strong-password>
NEUROVISTA_DOCTOR_EMAIL=doctor@example.org
NEUROVISTA_DOCTOR_PASSWORD=<strong-password>
NEUROVISTA_RESEARCHER_EMAIL=researcher@example.org
NEUROVISTA_RESEARCHER_PASSWORD=<strong-password>
```

Use `NEUROVISTA_SECURE_COOKIES=1` only when the application is served over HTTPS.

## Data and privacy scope

- Case labels must remain anonymised codes rather than patient names.
- A Radiologist sees only cases created by that account.
- Researchers receive completed-case measurements for aggregate analysis but cannot open MRI slices, 3D volumes or downloadable artifacts.
- Doctors can inspect completed cases and add a named review; they cannot upload or delete data.
- The application is an educational decision-support prototype and does not provide a diagnosis.
