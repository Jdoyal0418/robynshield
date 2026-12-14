# Manual test report — December 14, 2026

Tested by the project owner in a desktop browser using fictional inputs, with screenshots and user confirmations. These checks concern the tested development build; the release snapshot changes only the visible version and prototype labels.

| Check | Evidence / result |
|---|---|
| Startup and branding | Screenshots show welcome screen and emblem |
| Theme | Light/dark screenshots and dark theme after refresh |
| Demo | 55%, 20/20 answers, 19 review areas |
| Walkthrough | OneDrive steps 1–4, progress and final verification visible |
| Update answer | 55% to 58%, 19 to 18 review areas, 0 to 1 updates |
| Demo reset | Returns to welcome and original 55% on reentry |
| Resume | Question 4 of 18 after refresh, owner confirmed |
| Full assessment | 100%, 18/18, zero review areas |
| Persistence and demo isolation | Owner confirmed original score remains |
| Backup and restore | Export inspected; restored notification and timestamp visible |
| Deletion cancellation | Owner confirmed score remains 100% |
| Responsive layout | Screenshots at simulated 320 and 400 CSS px |
| Keyboard | Owner confirmed Tab focus and Enter activation |

Earlier development runs reported 41 cumulative simulated logic checks (some overlap), plus a simulated full assessment workflow. The actual Playwright suite was not executed because browser navigation was blocked in the assistant environment. No independent security audit, exhaustive keyboard/screen reader testing, formal contrast review or full cross-browser testing was performed. Checklist retention and all priority reorder cases are not independently verified. No production hosting test yet.
