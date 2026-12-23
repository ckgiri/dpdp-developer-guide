# 1. Does it apply to you?

If your database has a row about a person in India, plan on yes.

Company size does not matter. A two-person startup and a bank follow the same basic rules. Nor does your address: a company in Singapore selling to people in India is covered too. *(Section 3)*

The government can exempt some businesses by notification, including recognised startups. *(Section 17(3))* Look for a notification that names your type of business before you count on it. Even then, only sections 5, 8(3), 8(7), 10 and 11 fall away. Security and breach reporting stay.

## Is this field personal data?

The test is whether the data is about someone who can be identified from it or in relation to it. *(Section 2(t))* So the same value can be personal in one table and harmless in another.

| Value | Personal data? |
| :--- | :--- |
| `priya@example.com` | Yes |
| `user_id = 8841` in your orders table | Yes, you can look her up |
| IP address next to a login | Yes |
| "412 orders from Patna in March" | No |
| "1 order from a village of 90 people" | Quite possibly |
| Hashed phone number | Yes. All Indian mobile numbers can be hashed and compared in minutes |

Data a person has made public herself is outside the Act, and so is purely personal or household use.

## Fiduciary or processor?

If you decide why the data is collected, you are the **Data Fiduciary** and the duties are yours. If you only handle it on someone's instructions, you are their **Data Processor**.

Most SaaS companies are both: a processor for customer data inside the product, and a fiduciary for their own sign-ups, billing and support.

## Find it before you fix it

Your `users` table is the easy part. Look here as well:

- application logs, error tracker payloads and session replays
- the support inbox and chat tool
- `export_final_v3.xlsx` in someone's Downloads folder
- the staging database restored from production last year
- URLs with an email address in the query string
- analytics events with a name or phone number in a property

For each one, write down what it is, why you have it, who receives it and when it goes. If nobody can answer "why", delete the field. It is the cheapest compliance work you will ever do.

[Next: Writing a notice people can read →](02-notice.md)
