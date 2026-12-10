# tasks.md: small steps in order

Write 5 to 8 tasks. Each one needs its rule numbers and a check.

- [x] Task 1 (R1, R6): Set up `logic.js` with `createKhata(savedData)` and `addCustomer({name,phone,limit})`. Validate trimmed name/phone, limit is a whole rupee > 0, and unique phone (exact match). Refusals return `{ok:false,error}` and change nothing. Check: run `tests.html` — T3 passes; invalid/duplicate customer is refused with a clear error.
- [x] Task 2 (R2, R3, R6): Implement `addUdhaar(phone,amount,date)` and `getBalance(phone)`. Validate amount is a whole rupee > 0; refuse unknown phone with a clear error. Balance = total udhaar minus total payments for that customer. Check: T1 and T4 pass in `tests.html`.
- [x] Task 3 (R3, R5, R6): Implement `addPayment(phone,amount,date)`. Validate amount is a whole rupee > 0; refuse unknown phone or payment greater than balance (equal allowed). No change on refusal. Check: T2 and T7 pass in `tests.html`.
- [x] Task 4 (R4, R6): Enforce udhaar limit in `addUdhaar`. Allow udhaar that reaches the limit exactly; refuse udhaar that would go above it with a clear error and no balance change. Check: T5 and T6 pass in `tests.html`.
- [x] Task 5 (R3, R7): Confirm separate-customer balances and persistence support in logic: `getData()` returns saveable state and `createKhata(savedData)` restores it. Check: T8 passes in `tests.html`; a new khata created from `getData()` keeps the same balances.
- [x] Task 6 (R1–R7): Build `index.html` and `ui.js`. Add forms (add customer, add udhaar, receive payment), customer balance list, and clear message area. Wire UI to logic; save/load with `localStorage` on every change. Check: manual add/udhaar/payment/refusal flows show clear messages; refresh keeps data.
- [x] Task 7 (R1–R7): Final verification. Run full test suite and manual smoke test. Check: `tests.html` shows T1–T8 all green; refresh persistence confirmed; no changes to `test-tool.js`, `tests.html`, or T1–T8 in `tests.js`.
