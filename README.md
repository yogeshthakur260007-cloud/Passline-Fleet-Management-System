# Passline · Fleet Management System UI

Yogesh Thakur · Data Alcott Systems · UX-LOG-002 · DAS-LOG-002

[Internship task](https://www.freeinternships.in/ui-ux-internship/remote-ui-ux-internship-fleet-management-ux-log-002.php) · [Figma design](https://www.figma.com/design/VJU8p1sPj0GkAwRLB7tvEP) · [Design rationale and wireframes](https://www.figma.com/design/VJU8p1sPj0GkAwRLB7tvEP?node-id=4-2569)

Passline is a responsive fleet management prototype for the Jalandhar–Mandi corridor. Dispatchers can locate a truck, check its assignment and book a brake inspection from the same dashboard.

![Passline desktop dashboard with fleet locations, alerts and weekly distance](screens/1440-01.png)

[Project report](Passline_Report.pdf) · [Video walkthrough](Passline_Demo.mp4) · [Design notes](Design.md) · [Screenshots](screens/)

## Run locally

Download or clone the repository, keep the folders together and open `index.html` in a browser. The prototype uses HTML, CSS, JavaScript and inline SVG. Fonts and icons are bundled. No installation or API keys are needed.

## Try the prototype

Choose [desktop](https://www.figma.com/proto/VJU8p1sPj0GkAwRLB7tvEP/Passline?node-id=3-2&starting-point-node-id=3%3A2), [tablet](https://www.figma.com/proto/VJU8p1sPj0GkAwRLB7tvEP/Passline?node-id=3-50&starting-point-node-id=3%3A50) or [mobile](https://www.figma.com/proto/VJU8p1sPj0GkAwRLB7tvEP/Passline?node-id=3-99&starting-point-node-id=3%3A99). Fit to width for the longer mobile screens. Use the sample sign-in. No passwords or network connection are needed.

1. On Overview, choose Brake check due → Book brake check → Confirm booking. Compare plate 2041, the 24 December slot and ₹1,800 estimate.
2. Open Live map → choose the Mandi marker → Vehicle details. Filter moving vehicles to remove parked units.
3. Choose Drivers → Simran Gill → Assignment history → Edit driver.
4. Choose Vehicles → Add vehicle → Save vehicle. Select the highlighted registration field to supply the sample value and save again. The search panel also demonstrates a no-results state.
5. Open Alerts → Fuel at 12% → Find fuel station. In Fuel, open the 8210 receipt and check 40 × ₹88 = ₹3,520.
6. In Reports, compare the week with December, then open Build report. Settings contains the notification rules, user roles and design samples.

## Contents

- Passline_Report.pdf covers the objective, design process, learning outcomes and proposed usability tests.
- Design.md explains the desk research, users, navigation, visual system and handoff.
- screens/ uses width and screen number. 00 sign-in, 01 overview, 02 map, 03 vehicles, 04 drivers, 05 maintenance, 06 fuel, 07 reports, 08 alerts, 09 settings, 10 registration. Additional numbers show alternate states.
- assets/ contains Lucide icons, licence notices and the schematic route as SVG. The map is illustrative and unsuitable for navigation.
- Passline_Demo.mp4 is a captioned tour of prototype states. Walkthrough.txt provides timed notes.
- Third-party notices are included for [Lucide](assets/Lucide-license.txt), [Inter](assets/Inter-license.txt) and [Roboto Mono](assets/Roboto-license.txt).

## Scope

This is a click-through design study. Locations, revenue, profiles, alert times and workshop records are fictional. Selected paths demonstrate interactions with prefilled data. Authentication, typing, permissions, GPS, bookings, report downloads and external services are simulated. Changes reset on navigation. No database is required.
