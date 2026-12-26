# DPDP Developer Guide

A customer emails you: *"Delete everything you have on me."*

Under India's DPDP Act you have to stop using her data. Under the 2025 Rules you also have to keep her order records and logs for a year. Under GST law you keep the invoice for about six. So what does your `DELETE /account` endpoint actually do?

This guide answers questions like that one, for the people who have to write the endpoint.

```mermaid
flowchart TD
    A[Erasure request] --> B{Open order, refund<br>or legal claim?}
    B -- Yes --> C[Finish that first.<br>Stop everything else now]
    B -- No --> D[Stop all use now]
    C --> D
    D --> E[Hide from staff, search,<br>marketing and reports]
    E --> F{Does another law<br>need this field?}
    F -- No --> G[Erase 1 year after<br>last processing]
    F -- Yes --> H[Erase when that<br>law's period ends]
```

The reasoning, and the part lawyers still argue about, is in [chapter 5](guide/05-retention-and-erasure.md).

## You have until 13 May 2027

That is when notice, consent, security, breach reporting, retention and user rights start to apply. The Data Protection Board provisions have been in force since November 2025, and Consent Manager registration opened in November 2026. *(Rule 1)*

If you only have a week, do these three. They take the longest to fix later:

1. **Find your data.** Most teams forget logs, CSV exports and the support inbox. [Chapter 1](guide/01-does-it-apply.md)
2. **Start recording consent properly.** You cannot recreate evidence afterwards. [Chapter 3](guide/03-consent.md)
3. **Get personal data out of your logs.** You must keep logs for a year, so whatever leaks into them stays. [Chapter 6](guide/06-security-and-logs.md)

## Contents

| | |
| :--- | :--- |
| 1 | [Does it apply to you?](guide/01-does-it-apply.md) |
| 2 | [Writing a notice people can read](guide/02-notice.md) |
| 3 | [Consent, and how to prove it](guide/03-consent.md) |
| 4 | [Access, correction and complaints](guide/04-user-rights.md) |
| 5 | [Keep it or erase it?](guide/05-retention-and-erasure.md) |
| 6 | [Security and logs](guide/06-security-and-logs.md) |
| 7 | [The first 72 hours of a breach](guide/07-breaches.md) |
| 8 | [Users under 18](guide/08-children.md) |
| 9 | [The users you already have](guide/09-existing-users.md) |
| 10 | [Vendors, AI APIs and servers abroad](guide/10-vendors-and-transfers.md) |

There is also a one-page [checklist](CHECKLIST.md).

## Code you can run

[`schema.sql`](examples/schema.sql) is a small database schema for notices, consent, requests and vendors. Triggers stop anyone from editing or deleting a consent record, including your own code. It is written for SQLite so you can try it at once, with notes for Postgres.

[`retention.js`](examples/retention.js) works out erase dates, and [`breach.js`](examples/breach.js) handles the 72-hour deadline.

```sh
git clone https://github.com/ckgiri/dpdp-developer-guide
cd dpdp-developer-guide
node --test
```

Needs Node 22.13 or later. Nothing to install.

## If you know GDPR

Do not copy your GDPR setup across and call it done. These differences catch people out:

- There is **no "legitimate interests"** ground. Section 7 has a short, closed list instead.
- A child is anyone **under 18**. For online services, GDPR countries set the consent age between 13 and 16.
- **Every** breach gets reported. There is no "low risk" exception.
- Notices must be available in **English and 22 Indian languages**.
- There is no right to data portability, and no special category for health or biometric data.
- People can **nominate** someone to use their rights after they die.

## How far to trust this

It is written from the text of the Act and Rules, and legal points name their section so you can check. Where the text is unclear, the guide says so and gives a reading. It is not legal advice, so have a lawyer review your plan. This project has no link to the Government of India, MeitY or the Data Protection Board.

Spotted a mistake? [Open an issue](https://github.com/ckgiri/dpdp-developer-guide/issues) with the section number. [Sources](SOURCES.md) · [Contributing](CONTRIBUTING.md)

## Also useful

[dpdp-for-ecommerce](https://github.com/ckgiri/dpdp-for-ecommerce) follows one order through an online store. [consentbar](https://github.com/ckgiri/consentbar) is a consent banner in 23 languages. [dpdp-india](https://github.com/dpdp-india/dpdp-india) masks Aadhaar, PAN and UPI IDs in logs. [dpdp-kit](https://github.com/yogesh2902/dpdp-kit) adds consent records, access requests and erasure to Node.js apps.

[MIT license](LICENSE) · [CK Giri](https://ckgiri.com)
