# spec.md: WHAT we are building

## Goal
Give a small shop owner in Karachi a simple page that tracks udhaar and payments and shows who owes how much.

## Features
- Add a customer (name, phone, udhaar limit)
- Add udhaar
- Receive a payment
- Show every customer with their balance

## Rules
- R1: A customer needs a name, a phone number and an udhaar limit (whole rupees, above 0). Two customers cannot have the same phone number.
- R2: Udhaar and payment amounts are whole rupees, more than 0.
- R3: Balance = all udhaar minus all payments. Each customer has a separate balance.
- R4: New udhaar cannot take the balance above the limit. Exactly at the limit is allowed.
- R5: A payment cannot be more than the balance.
- R6: If something is refused, nothing changes and the page shows a clear message.
- R7: The data is still there after refreshing the page.
- R8: A customer can be removed only when their balance is exactly Rs 0. If the balance is above Rs 0, the removal is refused, nothing changes, and a clear message is shown. Removing a customer also removes that customer's udhaar and payment history.

## Edge cases
- R6: If any action is refused, nothing changes and the page shows a clear message.
- R1: A missing name, missing phone, missing limit, non-whole limit, or limit of 0 or less is refused.
- R1: A phone number that already belongs to another customer is refused.
- R2: An udhaar or payment amount of 0, below 0, or not a whole number is refused.
- R4: Udhaar that would take the balance above the limit is refused. Udhaar that brings it exactly to the limit is accepted.
- R5: A payment greater than the balance is refused. A payment equal to the balance is accepted.
- R3: Each customer's balance uses only that customer's udhaar and payments.
- R7: Customers, udhaar, payments, and balances remain after a refresh.
- R8: A customer whose balance is exactly 0 can be removed, including a new customer with no entries or a customer whose payments equal their udhaar.
- R8: A customer whose balance is above 0 cannot be removed; the customer and all entries stay unchanged.
- R8: Removing a customer deletes that customer's udhaar and payment history; the phone number can then be used for a new customer.
- R8: Removing a phone number that does not belong to a customer is refused.

## Not included
- Login
- Online payment
- SMS

## Change log
- Version 1: first version
- Version 2: added R8 — remove a customer whose balance is exactly 0.