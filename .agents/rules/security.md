
---
trigger: always_on
description: "Security requirements for the Residence Crystal application."
---

# Security Rules

- Follow OWASP ASVS principles appropriate to the application.
- Validate all untrusted inputs.
- Apply server-side authentication and authorization.
- Use secure session cookies and CSRF protection.
- Hash passwords with Argon2id.
- Never store passwords or tokens in plaintext.
- Never hardcode secrets.
- Protect against SQL injection and XSS.
- Apply rate limiting to authentication endpoints.
- Use Helmet and secure HTTP headers.
- Avoid leaking stack traces and internal errors.
- Use HTTPS in production.
- Keep dependencies updated.
- Run dependency and security scans.
- Review file uploads and external integrations for security risks.
- Audit sensitive financial and administrative operations.