
export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  icon: string;
  content: string;
};

export const posts: BlogPost[] = [
  {
    slug: "broken-access-control-rest-apis",
    title: "Understanding Broken Access Control in REST APIs",
    description:
      "Understanding object-level authorization failures and effective remediation strategies.",
    category: "API Security",
    tags: ["OWASP", "BOLA", "IDOR", "API Security"],
    icon: "shield",
    content: `
## Introduction

Broken access control occurs when an application fails
to enforce restrictions on what authenticated or
unauthenticated users are permitted to access.

In REST APIs, Broken Object Level Authorization (BOLA)
is a particularly important security risk.

## Understanding the vulnerability

Consider an API endpoint that retrieves information
about a particular document.

\`\`\`http
GET /api/documents/1001 HTTP/1.1
Host: example.com
Authorization: Bearer <token>
\`\`\`

An authenticated user should only be permitted to
retrieve documents that they are authorized to access.

If the server accepts an alternative document identifier
without verifying ownership or permissions, unauthorized
access may become possible.

## Security testing methodology

During an authorized assessment:

1. Create separate test accounts.
2. Identify objects belonging to each account.
3. Capture legitimate API requests.
4. Verify authorization using controlled test objects.
5. Confirm whether unauthorized access is prevented.
6. Document the observed behaviour and business impact.

## Potential impact

- Unauthorized access to sensitive information.
- Unauthorized modification of application resources.
- Cross-account data exposure.
- Violation of confidentiality and integrity requirements.

## Recommended remediation

- Enforce server-side authorization for every object.
- Validate ownership and tenant boundaries.
- Apply the principle of least privilege.
- Implement centralized authorization policies.
- Include negative authorization tests in development.
- Monitor suspicious object access patterns.

Using unpredictable identifiers alone does not replace
proper authorization checks.

## Conclusion

Authentication establishes identity, while authorization
determines what that identity is permitted to access.

Both controls must be implemented independently and
consistently across API endpoints.

## References

- [OWASP API Security Top 10](https://owasp.org/API-Security/)
- [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)
`,
  },

  {
    slug: "secure-logout-session-invalidation",
    title: "Why Logout Should Invalidate Session Tokens",
    description:
      "Exploring session persistence, token lifecycles and secure logout mechanisms.",
    category: "Web Security",
    tags: ["JWT", "Session Management", "Authentication"],
    icon: "key",
    content: `
## Introduction

Logging out of an application should terminate the
user's authenticated session according to the
application's security requirements.

Removing a token from the browser does not necessarily
invalidate that token on the server.

## Understanding session persistence

Applications commonly use session cookies, access
tokens and refresh tokens to maintain authenticated
sessions.

If a previously issued token remains usable after
logout, anyone possessing that token may retain
access until it expires or is revoked.

## Security testing methodology

During an authorized security assessment:

1. Authenticate using a test account.
2. Capture a legitimate authenticated request.
3. Log out through the application interface.
4. Replay the previously captured request.
5. Evaluate the response and accessible functionality.
6. Verify refresh token behaviour separately.

The expected behaviour depends on the application's
session architecture and security requirements.

## Access tokens and refresh tokens

| Token | Primary purpose |
| --- | --- |
| Access token | Access protected application resources |
| Refresh token | Obtain a new access token |

Revoking a refresh token prevents further token renewal,
but an existing access token may remain valid until
its expiration time.

## Recommended remediation

- Invalidate server-side sessions during logout.
- Revoke refresh tokens and associated token families.
- Use short-lived access tokens.
- Implement access token revocation where immediate
  invalidation is required.
- Apply secure cookie attributes.
- Monitor suspicious token reuse.

## Conclusion

Secure logout requires more than clearing browser
storage or redirecting users to a login page.

Session lifecycle management should account for
token expiration, revocation and application risk.

## References

- [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
`,
  },

  {
    slug: "android-application-security-testing",
    title: "Android Application Security Testing Methodology",
    description:
      "A practical approach to Android static and dynamic security analysis.",
    category: "Mobile Security",
    tags: ["Android", "MobSF", "JADX", "OWASP MASVS"],
    icon: "mobile",
    content: `
## Introduction

Mobile application security testing combines static
analysis and dynamic analysis to evaluate the security
of an application and its interaction with backend
services.

## Static analysis

Static analysis involves inspecting an application
without executing it.

Common areas of review include:

- AndroidManifest.xml configuration.
- Application permissions.
- Exported activities and services.
- Hardcoded sensitive information.
- Network security configuration.
- Cryptographic implementations.
- Third-party dependencies.

## Useful tools

| Tool | Purpose |
| --- | --- |
| MobSF | Automated mobile security analysis |
| JADX | Android application decompilation |
| APKTool | APK resource and manifest inspection |
| ADB | Android device communication |
| Burp Suite | Authorized network traffic analysis |

## Dynamic analysis

Dynamic analysis evaluates application behaviour
while it is running in a controlled test environment.

Typical areas of assessment include:

- Runtime data storage.
- Application logging.
- Authentication and session management.
- Network communication.
- Sensitive information handling.
- Inter-component communication.

## Example environment checks

\`\`\`bash
adb devices
adb shell getprop ro.build.version.release
adb shell getprop ro.build.version.sdk
\`\`\`

These commands help identify the connected Android
test environment and its operating system version.

## Reporting

Security observations should be supported by
reproducible evidence, realistic impact analysis
and actionable remediation recommendations.

Testing should be performed only on applications
and environments for which authorization has
been granted.

## Conclusion

Automated scanning provides a useful starting point,
but manual validation is essential for distinguishing
genuine security vulnerabilities from false positives.

## References

- [OWASP Mobile Application Security](https://mas.owasp.org/)
- [OWASP Mobile Application Security Testing Guide](https://mas.owasp.org/MASTG/)
`,
  },
];

export function getReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}
