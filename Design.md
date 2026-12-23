# Passline design notes

## The shift

At 09:15 a dispatcher sees a parked truck in Mandi and a moving vehicle in Bilaspur with 12% fuel. The dispatcher needs a different response for each. On the first path the interface offers the maintenance record and a booking. The second path leads to partner stations.

## Desk research

The following product references informed the design. No field interviews or measured time savings are claimed.

| Reference | Pattern considered | Choice for Passline |
| --- | --- | --- |
| [Samsara GPS tracking](https://www.samsara.com/products/telematics/gps-fleet-tracking) | Locating vehicles in real time | Show a timestamp alongside the map, with a location list underneath. |
| [Motive Fleet View](https://helpcenter.gomotive.com/hc/en-us/articles/40452783244701-Track-vehicles-on-Fleet-View) | Inspecting a particular vehicle on a fleet map | Open a small record over the route so the dispatcher keeps the surrounding area in view. |
| [Fleetio meter readings](https://help.fleetio.com//meters/reset-meter-values) | Service intervals can depend on date or meter readings. | Pair the odometer with service history and the calendar. A future version could support both triggers. |

## Proposed users

- Meera, fleet manager, compares running costs and decides whether a workshop visit fits the schedule. She needs a dated service history and an estimate before booking.
- Kabir, dispatcher, checks where a vehicle stopped and who is driving. He needs a route, timestamp, plate and assignment in the same flow.
- Simran, driver, checks an assignment before leaving the depot. A compact mobile record keeps the plate close to the driver's name. The prototype uses a shared manager workspace for the demo.

## Information architecture

| Group | Screen paths |
| --- | --- |
| Access | Sign in → registration and roles, or password reset → confirmation |
| Operations | Overview → live map → vehicle record → assigned driver |
| People | Drivers → licence and performance → assignment history → edit |
| Upkeep | Maintenance → calendar, upcoming jobs, workshop directory, history and booking |
| Spend | Fuel → receipt or station directory. Reports → period, metrics and export preview |
| Exceptions | Alerts → issue, action or archive. Settings → rules, users, permissions and integrations |

## Visual direction and handoff

The mood board draws on amber road signs, pale topographic contours, a navy dispatch desk and the aligned numbers on workshop receipts. See the editable board to the left of the desktop frames. The map is a hand-built schematic with sample positions.

| Token | Value | Use |
| --- | --- | --- |
| Primary | #FFB74D | Current navigation and primary actions with dark type |
| Secondary | #2C3E50 | Navigation rail, headings and chart bars |
| Success | #10B981 | Moving or confirmed |
| Warning | #F59E0B | Attention or review |
| Danger | #EF4444 | High priority or missing information |
| Route | #3467B0 | Route line and inline links |

Inter Bold headings use a 48, 36, 30, 24, 18 and 16 px scale. Inter Regular body text uses 14 px and captions use 12 px. Roboto Mono distinguishes plates, cost and readings. Keep the 8 px spacing rhythm. The desktop guide has 12 columns with 24 px gutters and 32 px outer margins. The navigation rail is 232 px wide. Tablets use a menu at 768 px, and phones use 16 px margins at 375 px.

## Components and states

- Primary and outline buttons have rest and hover variants. Use the primary button to progress and the outline to cancel or inspect. Prototype links use a short 180 ms dissolve.
- The vehicle status component has moving, parked and service examples. A coloured dot is paired with text. The compact rows also show idle.
- Forms keep labels above values. A blank registration leads to a validation state, then to a sample corrected record. Use the map detail layer as a dismissible popup.
- The 40 px controls are a prototype dimension. In development, extend touch hit areas to at least 44 px where spacing permits, support keyboard focus and announce validation errors.
- Summary widgets show a shift snapshot. Five moving vehicles out of eight give 62.5% utilisation. December fuel volume of 946 litres at the sample price of ₹88 gives ₹83,248. Small KPI bars are illustrative. Use the labelled weekly charts for comparisons.
- Production handoff would require access controls, verified GPS timestamps, map licensing, driver privacy controls and persistent form validation. Test the workflows with a dispatcher before connecting real data.

## Home and navigation

The route photograph is an AI-generated illustration of a freight run in the hills. On the desktop layout the cab sits to the right of the headline. The phone layout places the cab below the actions. The dashboard and map are available directly from the home page, while sign-in remains a separate sample flow. The browser version respects reduced-motion preferences and the Escape key closes open menus.
