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

## Copies in your other tables

Say your reviews show the author's name, and the name is saved in the `reviews` table:

```sql
CREATE TABLE reviews (
  id          INTEGER PRIMARY KEY,
  user_id     TEXT REFERENCES users (id) ON DELETE SET NULL,
  author_name TEXT NOT NULL,
  body        TEXT NOT NULL
);
```

Delete her row in `users`, and her reviews stay with `user_id` empty and her name still on them. That name is still personal data. *(Section 2(t))* You also can no longer find those rows by her ID. If your cleanup runs after that, it matches 0 rows and reports no error.

So the order matters. Clean the other tables first and delete the user last, in one transaction:

```sql
BEGIN;
SELECT 1 FROM users WHERE id = 'u1' FOR UPDATE;  -- Postgres. SQLite does not need it.
UPDATE reviews SET author_name = 'Deleted user' WHERE user_id = 'u1';
DELETE FROM users WHERE id = 'u1';
COMMIT;
```

The `FOR UPDATE` line is for a review she posts while this runs. Without it, that review can be saved between the last two steps and keep her name.

To find the tables to check in Postgres, list everything that points at `users`:

```sql
SELECT conrelid::regclass AS table_name, confdeltype AS on_delete  -- n = SET NULL, c = CASCADE
FROM pg_constraint
WHERE contype = 'f' AND confrelid = 'users'::regclass;
```

This only finds foreign keys. Copied names, emails and phone numbers can also be in tables that do not point at `users`. Search the column names for them, and add the words that your schema uses:

```sql
SELECT table_name, column_name
FROM information_schema.columns
WHERE table_schema NOT IN ('pg_catalog', 'information_schema')
  AND column_name ~* 'name|email|phone|mobile|address'
ORDER BY table_name, column_name;
```

Free text, such as the review itself, can also name her, and no query will find that for you.

## Backups

Nobody edits individual rows inside a backup. Let backups expire on schedule, keep a list of erased user IDs, and re-apply that list after any restore. Test that second step, because it is the one people skip.

## Very large platforms

E-commerce entities and social media intermediaries with 2 crore or more registered users in India, and online gaming intermediaries with 50 lakh or more, must also erase users who have not been in touch for three years. *(Rule 8(1), Third Schedule)* Warn them at least 48 hours before. *(Rule 8(2))* Account access and stored balances are excluded.

[Next: Security and logs →](06-security-and-logs.md)
