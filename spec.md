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

## Edge cases
- R6: If any action is refused, nothing changes and the page shows a clear message.
- R1: A missing name, missing phone, missing limit, non-whole limit, or limit of 0 or less is refused.
- R1: A phone number that already belongs to another customer is refused.
- R2: An udhaar or payment amount of 0, below 0, or not a whole number is refused.
- R4: Udhaar that would take the balance above the limit is refused. Udhaar that brings it exactly to the limit is accepted.
- R5: A payment greater than the balance is refused. A payment equal to the balance is accepted.
- R3: Each customer's balance uses only that customer's udhaar and payments.
- R7: Customers, udhaar, payments, and balances remain after a refresh.

## Not included
- Login
- Online payment
- SMS

## Change log
- Version 1: first version