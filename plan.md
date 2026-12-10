# plan.md: HOW we will build it

## Files
(What does each file do?)
- `index.html` — Page structure: forms to add customer / add udhaar / receive payment, a message area, and a list showing each customer with balance. Loads scripts with normal `<script>` tags (`logic.js`, then `ui.js`).
- `logic.js` — Rules only. Defines `createKhata(savedData)` and all business logic (R1–R6). No DOM, no `localStorage`.
- `ui.js` — Page behavior: reads form inputs, calls `logic.js`, shows clear success/error messages (R6), renders customer balances, and saves/loads data with `localStorage` (R7).
- `tests.html`, `tests.js`, `test-tool.js` — Existing test runner/tests. Do not change (T1–T8 stay as given).

## Data
(What do we save, and what does it look like?)
- `ui.js` stores one key in `localStorage` (e.g. `mini-khata`) containing JSON from `getData()`.
- `createKhata(savedData)` accepts that saved data to restore state (R7).
- Data shape (plain JS objects):
  - `{ customers: [ { name: string, phone: string, limit: number, entries: [ { type: "udhaar"|"payment", amount: number, date: string } ] } ] }`
- Balance is not stored; it is calculated as total udhaar minus total payments for that customer (R3).
- Phone is the customer identifier (exact string match after trim). Dates are stored as given.

## Functions
(Which function follows which rule?)
- `createKhata(savedData)` — Creates/loads khata state; uses `savedData` when provided (R7). Returns the API below.
- `addCustomer({ name, phone, limit })` — R1: trim/check name and phone present; limit is a whole rupee > 0; phone not already used (exact match). R6: refusal returns `{ ok:false, error:"..." }` and changes nothing; success returns `{ ok:true }`.
- `addUdhaar(phone, amount, date)` — R2: amount whole rupee > 0. R6: refuse unknown phone or invalid input with clear error, no change. R4: refuse if new balance would exceed limit; exact limit allowed. R3: record udhaar entry for that customer.
- `addPayment(phone, amount, date)` — R2: amount whole rupee > 0. R6: refuse unknown phone or invalid input with clear error, no change. R5: refuse if amount > balance; equal to balance allowed. R3: record payment entry.
- `getBalance(phone)` — R3: returns udhaar total minus payment total for that phone. Returns `0` for an unknown phone (not covered by T1–T8).
- `getData()` — Returns current data in the saveable shape for `localStorage` (R7).

## How we will test
- Run `tests.html` in the browser after logic tasks; all given T1–T8 must pass.
- Manual checks per task (see `tasks.md`): refused actions show a clear message and leave data unchanged (R6).
- Manual R7 check: add data, refresh page, confirm customers/balances remain (verify on live/Vercel link if local-file storage is unreliable).
