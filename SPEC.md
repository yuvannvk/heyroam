# heyroam V0 Product Spec

**Status:** Draft for the first build  
**Product:** heyroam  

## 1. Product summary

heyroam is an AI travel executive for small companies. A traveler pings Roam with their travel needs. Roam finds and books travel within company rules, keeps the trip information current, and contacts a company admin when it needs authority or a human decision.

Each user also gets a personal travel mode. Personal trips are kept separate from company trips and use personal payment.
And user can set preferences which will be used for both company and personal travel.

## 2. V0 customer

- Startups and small companies with 10–100 people.
- A company has one or more admins and invited members.
- The initial buyer is the founder, operations lead, or office manager who currently handles travel or approves it.
- Prioritize companies with recurring business travel and no dedicated travel team.

## 3. Product promise
**Ping Roam for work or personal travel. It handles everything from planning to disruption, for company travel within your company’s rules, and asks an admin only when it needs permission—all right at your fingertips. With clear separation between personal and company travel, you can focus on what matters most.**

V0 succeeds when a traveler can request and complete a trip — company or personal — without manually searching multiple booking sites, while the company retains control over spending and exceptions on company trips.

## 4. Core users and permissions

### Personal user

- Creates an account with email verification or Google sign-in via Clerk.
- Has a personal travel sidekick: Roam plans, searches, and books their personal trips and handles disruptions.
- Can set personal preferences that apply to their own travel.
- Pays for personal bookings using personal payment details.
- Can create or join one company in V0.

### Company member

- Requests business trips for themselves via pinging roam.
- Sees and manages their own company trips via roam.
- Can use personal mode without exposing personal trips to the company and reusing their personal preferences.

### Company admin

- Creates the company and invites members.
- Sets travel rules and Roam’s spending/booking authority or generate a company travel policy and paste one.
- Receives requests Roam cannot safely handle on its own.
- Can approve, reject, or edit an escalated request.
- Can view company trips and an activity history of Roam’s decisions in a dashboard.

For V0, each user belongs to at most one company. The app should make the active mode clear: **Personal** or **Company**.

## 5. Main flows

### 5.1 Sign up and company setup

1. User signs up with email verification or Google.
2. HeyRoam creates a personal account by default.
3. User can create a company or accept an invite.
4. Company creator becomes the first admin.
5. Admin invites members by email.
6. Admin sets the company’s travel rules and Roam authority.

### 5.2 Admin sets Roam authority

Company admins can set a small set of understandable rules:

- Flight cabin policy: Roam books economy by default, allowing premium economy or business only with explicit admin approval, a permitted role/route policy, or a fare difference within the approved exception amount, and must verify cabin, fare brand, baggage, change rules, and basic economy restrictions before presenting or booking.
- Maximum flight price: the admin sets per-trip or per-person caps (optionally split by domestic/international, one-way/round-trip, or advance/last-minute) that include taxes, fees, seat selection, baggage, and mandatory add-ons, and any total above the cap requires approval before payment.
- Maximum hotel price: the admin sets a nightly and optional total-stay cap including taxes and required fees, plus location radius, star rating, preferred brands, neighborhood exclusions, and room-sharing rules, and rates above the cap must be escalated with a clear price breakdown.
- Refundability and change rules: Roam prefers refundable or changeable options within budget, requires fully refundable fares when trips may change or policy demands it, and must show savings, cancellation deadlines, and company risk when recommending non-refundable options.
- Escalation routing and authority: the admin designates a primary and backup approver, defines no-response and urgent-disruption handling, and specifies whether Roam may rebook within existing limits, with every escalation stating the triggered rule, options considered, price impact, and decision needed.
- Policy source and interpretation: admins can configure rules directly or paste an existing policy, which Roam parses into applicable rules, flags ambiguous or conflicting clauses for admin confirmation, and escalates requests that don't clearly fit rather than guessing.
- Audit and override trail: every auto-booking, approval, rejection, edit, and override is recorded with actor, timestamp, rule applied, price shown, booking reference, and exception reason, and limit changes apply only to new requests unless an admin approves a retroactive exception.

Roam must explain why it is escalating. It must not book a company trip that exceeds a configured approval limit without approval.

### 5.3 Request and book a company trip

1. Member starts a trip request in the HeyRoam web app (or over a supported messaging channel like imessage, telegram, whatsapp using photonhq etc -> would integrate after complete the web part).
2. Member provides destination, dates or meeting time, traveler, and any important preferences or learns from memory via user interactions.
3. Roam asks for missing information only when needed to search or book or get info from memory.
4. Roam searches available flights and hotels through Jinko.
5. Roam presents a recommended option with price, timing, and relevant trade-offs.
6. If the option is within authority, Roam can proceed to booking after the traveler confirms the selection.
7. If it exceeds authority or key information is uncertain, Roam asks the admin to approve or choose.
8. Roam shows the current booking, trip status, confirmation details, and next actions in the trip view.
9. Chat with roam even in company mode is private that specific user only.

### 5.4 Personal trip

1. User switches to Personal mode before starting the request.
2. Roam searches through Jinko and helps the user select an option.
3. User confirms and pays with personal payment details.
4. Personal trip details are visible only to that user.

### 5.5 Trip changes and exceptions

- Roam displays trip and booking status when available from Jinko.
- When a supported change or cancellation is requested, Roam explains the cost and consequences before acting.
- Roam escalates decisions outside its authority to the company admin for company trips.
- If the API cannot complete an action, Roam clearly says what failed and gives the traveler the next available action. It must not claim a booking or change succeeded until confirmed.

## 6. V0 requirements

### Must have

- Email verification and Google sign-in.
- Personal account created by default.
- Company creation, invite acceptance, and member list.
- Admin and member roles.
- Clear Personal/Company mode selection.
- Company travel authority settings.
- Trip request and guided information gathering.
- Flight and hotel search through Jinko.
- Booking handoff/checkout through supported Jinko flow.
- Trip status and confirmation display.
- Admin approval path for requests outside configured authority.
- Activity history for booking and approval decisions.
- Clear failure, pending, and confirmed states.

### Should have if the Jinko flow supports them cleanly

- Supported flight changes, refunds, and hotel cancellations.
- Email notifications for booking confirmation and admin approvals.
- A simple trip timeline.

## 7. Out of scope for V0

- Expenses, reimbursements, corporate cards, or accounting integrations.
- Complex policy rules, multi-step approval chains, budgets by department, or custom roles.
- Enterprise SSO, SCIM, and multiple legal entities.
- Visa processing, insurance, loyalty optimization, and detailed analytics.
- A separate consumer growth product for personal travel.
- Claims of 24/7 human support unless HeyRoam can provide it.

## 8. Initial technical direction

- **Authentication:** Clerk.
- **Travel search and booking:** Jinko API.
- **Agent runtime:** Cloudflare Agents SDK.
- **Browser infrastructure:** Browserbase or cloudflare providing browser automation.
- **Web interface:** primary V0 surface.

The agent must use explicit tool results for prices, availability, booking status, and confirmation numbers. It must not invent these details.

## 9. Safety and trust rules

- Company and personal trips must remain separate in records and payment flow.
- Roam must show the total price and important cancellation terms before booking.
- Roam must get traveler confirmation before final booking in V0.
- Company policy controls whether admin approval is also required.
- Roam must never imply a trip is booked until Jinko confirms it.
- Every admin approval, rejection, and booking action must be recorded with actor and timestamp.
- If an admin does not respond, Roam leaves the request pending and tells the traveler. It must not silently exceed authority.

## 10. V0 success measures

Track these for each pilot company:

- Time from trip request to confirmed booking and handling disruption throughout the trip.
- Percentage of requests completed without admin intervention.
- Percentage of requests completed without the traveler manually searching elsewhere.
- Booking and change failure rate.
- Number of escalations and reasons.
- Whether the admin and traveler say they would use Roam for the next trip.

The first proof is not a large feature count. It is a few real company trips handled correctly from request through confirmed booking, with clear admin control.

