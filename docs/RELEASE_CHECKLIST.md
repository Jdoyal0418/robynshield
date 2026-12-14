# RobynShield release verification

Run these checks against the development version before publication. Use fictional data only. Record browser version, viewport, outcome, and any defects.

## Browser checks
- Open index.html in Chrome, Edge, Firefox and Safari where available.
- Verify the emblem, favicon, theme switch and absence of console errors.
- Complete a fresh solo assessment, review answers, finish, and inspect score and priorities.
- Repeat with a small team and verify adaptive questions.
- Update one answer and verify score changes without deleting history.
- Follow an improvement walkthrough; refresh and verify saved progress.
- Refresh an unfinished assessment and verify it resumes.
- Enter and exit Demo Mode and confirm personal progress remains unchanged.
- Export a backup, clear data after confirmation, and restore the backup.
- Cancel restore and deletion; verify data remains unchanged.
- Import an invalid JSON file and verify old data remains intact.
- Simulate blocked local storage and verify a visible warning.
- Verify recovery preserves corrupt saved data until explicit clear or successful restore.

## Accessibility and responsive checks
- Test widths 320, 375, 768 and 1440 CSS pixels.
- Check keyboard-only navigation, visible focus, labels, reading order, and focus after changing pages.
- Check contrast in both themes and at 200% zoom.
- Check that bottom navigation does not obscure controls.
- Test screen reader announcements for errors and progress.
- Check touch targets and no unintended horizontal scrolling.

## Publication gates
- Review source, images, documentation and metadata for personal or sensitive data.
- Create a separate clean public snapshot without private commit history.
- Confirm applicable third-party licenses and working product name availability.
- Use fictional demo records and state explicitly that results are educational, self-reported, not an audit.
- Review storage isolation and deploy on a separate origin where practical.
- Update screenshots only after real browser checks.
- Do not claim certification, compliance, or comprehensive security validation.

## Status
The custom vector emblem and favicon are implemented. Prior simulated-browser checks are documented in SECURITY_REVIEW.md. This checklist is pending execution in real browsers; it is not a record of passed browser tests.

## Automated browser smoke suite
From a local clone of this branch, with Node.js installed, run `npm install --no-save --package-lock=false @playwright/test`, `npx playwright install chromium`, then `npx playwright test tests/browser.spec.cjs --workers=1`. The suite covers completion, reload/resume, and four viewport widths in light and dark themes. It has been authored but not executed; it does not replace the full checklist. No hosted CI workflow has been enabled.
