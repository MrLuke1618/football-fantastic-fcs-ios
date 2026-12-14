# Football: Fantastic FCs (iOS)

Capacitor iOS build & CI/CD repository for **Football: Fantastic FCs** (`com.footballfantastic.fcs`).

## Automated TestFlight Versioning Rule
- `codemagic.yaml` automatically increments iOS TestFlight build numbers on every build using Codemagic's built-in `$PROJECT_BUILD_NUMBER` (`agvtool new-version -all $PROJECT_BUILD_NUMBER`).
- **Do not manually bump `CFBundleVersion`** when pushing updates to `main`.
- Keep `.p8` / `.p12` signing keys and App Store Connect API credentials outside this repository (`.gitignore` blocks them).
