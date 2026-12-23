# 5. Keep it or erase it?

This is the chapter to argue about with your lawyer.

**Section 8(7)** says erase personal data when consent is withdrawn or the purpose is over, unless a law requires you to keep it.

**Rule 8(3)** says keep personal data, traffic data and processing logs for *at least* one year from the processing.

The Rules illustrate the second with an e-book sale. The platform must keep the order details, personal data and logs for at least a year, "even if X deletes her account".

## One way to read them together

Withdrawal ends your *use* of the data immediately. It does not end your *duty to hold* it for the rest of the year. So there are three states:

| State | Who can see it |
| :--- | :--- |
| Active | The product and the staff who need it |
| Restricted | A named legal or security role, with every access logged |
| Erased | Nobody |

A `deleted_at` column does not get you to "restricted" if support, search and the nightly marketing sync still read the row. Moving the data to a separate schema with its own permissions is safer than trusting every query to filter it.

**The open question:** Rule 8(3) says the data is kept "for the purposes as specified in the Seventh Schedule", which are about government access. Some read that as narrowing the rule. The illustration suggests it is broad. Until the Board or a court settles it, the cautious choice is to keep the year and tell the user plainly.

## Working out the date

```js
import { erasurePlan } from "./examples/retention.js";

erasurePlan({
  endedAt: new Date("2027-08-01"),          // she asked today
  lastProcessedAt: new Date("2027-07-10"),  // her last order was delivered
});
// stop using: 1 August 2027, erase: 10 July 2028
```

Pass `otherLawUntil` for fields another law needs, such as invoices. Do it field by field. A tax invoice needs her name, and it does not need her delivery notes.

## Backups

Nobody edits individual rows inside a backup. Let backups expire on schedule, keep a list of erased user IDs, and re-apply that list after any restore. Test that second step, because it is the one people skip.

## Very large platforms

E-commerce entities and social media intermediaries with 2 crore or more registered users in India, and online gaming intermediaries with 50 lakh or more, must also erase users who have not been in touch for three years. *(Rule 8(1), Third Schedule)* Warn them at least 48 hours before. *(Rule 8(2))* Account access and stored balances are excluded.

[Next: Security and logs →](06-security-and-logs.md)
