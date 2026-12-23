# 2. Writing a notice people can read

"By continuing, you agree to our Terms and Privacy Policy" does not meet the Rules. A notice has to make sense **on its own**, without the reader opening anything else. *(Rule 3(a))*

It needs four things: the data, item by item; what each is for; a link to withdraw consent and use other rights; and how to complain to the Board. *(Section 5, Rule 3)*

Here is one for a clinic booking app:

> **To book your appointment we need:**
>
> **Name and age**, so the doctor knows who is coming
> **Phone number**, to confirm the time or tell you about a delay
> **Reason for visit**, shared only with the doctor you choose
>
> Change your mind or see your data: clinic.example/my-data
> Not happy with our answer? You can complain to the Data Protection Board of India.

That is about 50 words. If yours is 600, it is probably a privacy policy with a new title.

## Phrases to cut

- *"We may collect information such as..."* Say exactly what you collect.
- *"To improve our services"* Improve what, using which data?
- *"Shared with trusted partners"* Name them, or at least say what kind and why.

## Twenty-three languages

The reader must be able to choose English or any of the 22 languages in the Eighth Schedule. *(Section 5(3))* This affects your design early, for three reasons:

- Urdu, Kashmiri and Sindhi run right to left.
- Translated text can be much longer than the English, so fixed-height boxes break.
- A mistranslated purpose is a wrong notice. Have a native speaker check it, even if a machine does the first draft.

Short notices are cheaper to translate, which is one more reason to keep them short.

## Never edit a live notice

If there is a dispute, you have to prove what this person was shown. *(Section 6(10))* So treat a notice like a database migration: once it ships, it is frozen, and a change means a new version. The `notices` table in [schema.sql](../examples/schema.sql) enforces that.

Fixing a typo does not need fresh consent. Adding a purpose does.

[Next: Consent, and how to prove it →](03-consent.md)
