# single-nextjs-npm-rsc-webpack - PRISTINE

This project contains pristine versions of React and react-server-dom-webpack without any known vulnerabilities.

## Project Type
Project with react-server-dom-webpack only (no Next.js) to test CVE-2025-55182 RSC vulnerability

## Key Difference from Other Test Cases

This test case is unique because it tests the **react-server-dom-webpack** package
in isolation, WITHOUT Next.js. While Next.js uses react-server-dom-webpack internally,
this test verifies that security patch tools can identify and fix the vulnerability
when the package is used as a direct dependency.

## Variant: pristine

### Dependencies
```json
{
  "reactVersion": "19.0.1",
  "reactDomVersion": "19.0.1",
  "reactServerDomWebpackVersion": "19.0.1"
}
```

## Vulnerability Details

CVE-2025-55182 affects the React Server Components packages:
- react-server-dom-webpack
- react-server-dom-turbopack
- react-server-dom-parcel

This is distinct from CVE-2025-66478 which affects Next.js itself.

Vulnerable versions: 19.0.0, 19.1.0, 19.1.1, 19.2.0
Fixed versions: 19.0.1, 19.1.2, 19.2.1

## Testing

To check for vulnerabilities:
```bash
npm test
```

To apply fixes:
```bash
npm run fix
```

## Setup

```bash
npm install
```

Note: This is a minimal test case that installs the packages but doesn't
run a full React Server Components application. The purpose is to verify
that security patch tools can detect and fix the vulnerable package.
