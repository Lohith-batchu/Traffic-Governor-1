# Notification bell fix

The earlier CSS hid `.top-actions .icon-button` at widths below 560px, hiding the notification bell. This patch keeps the bell visible, ensures the trigger is an explicit button, and raises the dropdown stacking context.

Open the extracted `TrafficGovernor_Interactive_Fixed` folder itself in VS Code (not an older parent project).

Run `npm install` and `npm run dev`.

Test: click the bell (an empty-state panel should open); save a demo policy; then reopen the bell to see an alert. Test at narrow phone width too.

The original Figma layout and demo interactions are otherwise unchanged.
