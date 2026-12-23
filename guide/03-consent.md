# 3. Consent, and how to prove it

Imagine this email arrives in 2028: *"I never agreed to WhatsApp messages."*

The burden of proof is on you. *(Section 6(10))* A `marketing_opt_in = true` column will not help much. It says nothing about when she agreed, what she read or in which language, and a script could have set it.

## Store events

Add a row each time someone says yes or no. Never update one.

```sql
INSERT INTO consent_events (user_id, purpose, action, notice_id, at)
VALUES ('u_8841', 'whatsapp_offers', 'given', 12, '2027-06-01T09:14:22Z');
```

`notice_id` points to the exact text and language she saw. The current answer is simply the latest row:

```sql
SELECT action FROM consent_events
WHERE user_id = 'u_8841' AND purpose = 'whatsapp_offers'
ORDER BY id DESC LIMIT 1;
```

In [schema.sql](../examples/schema.sql), triggers reject any `UPDATE` or `DELETE` on this table. When the retention period ends, erase through a separate, logged job.

## Check at the moment of use

The common bug is checking consent when the campaign is *built* and sending it two days later. Someone who withdrew in between still gets the message. Check in the worker, just before the send.

## You do not always need consent

Asking for consent you do not need is a mistake too, because consent can be withdrawn.

Section 7 lists the other grounds. The useful one is 7(a): someone gives you data for an obvious purpose and has not objected. The Act's example is a customer who gives a pharmacy her number and asks for a receipt by message. The receipt is fine. Adding her to a health tips list is not.

Section 7(i) covers some employment purposes. There is no general "legitimate interests" ground, so a GDPR balancing test has nothing to attach to here.

## What makes consent invalid

It must be free, specific, informed, unconditional and unambiguous, with a clear affirmative action. *(Section 6(1))* In practice, these fail:

- a ticked box the user has to untick
- one "I agree" covering delivery, ads and data sharing together
- an app that will not open until you allow contacts it does not need. The Act uses almost this example, with a telemedicine app
- a bright "Accept all" beside a grey "Manage options" link

## Withdrawal

It has to be about as easy as giving consent was. *(Section 6(4))* Count the taps for each and compare.

Then stop within a reasonable time, and make your vendors stop. *(Section 6(6))* What you did before the withdrawal stays lawful. *(Section 6(5))*

[Next: Access, correction and complaints →](04-user-rights.md)
