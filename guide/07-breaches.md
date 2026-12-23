# 7. The first 72 hours of a breach

It is Friday, 7:40 pm. A security researcher emails to say your invoice bucket is public.

The clock starts when you become **aware**. *(Rule 7(2)(b))* Write that time down first.

## Is it a breach?

Yes, even if you see no sign of a download. Accidental disclosure or loss of access that compromises confidentiality, integrity or availability is enough. *(Section 2(u))* Ransomware counts, and so does a customer list sent to the wrong person.

There is no size threshold. One affected person is reportable, which will surprise anyone used to GDPR.

## Friday night

1. Close the hole. Save the access logs **before** you change anything that might rotate them.
2. Find out who is affected. If you cannot tell, assume everyone whose data was exposed.
3. Tell the Board what you know: nature, extent, timing, location and likely impact. This first message goes "without delay". It can be incomplete, and it should not be late. *(Rule 7(2)(a))*
4. Tell the affected people, also without delay. *(Rule 7(1))*

CERT-In's directions have a separate and much shorter reporting window. Check that at the same time.

## What to tell people

Say what happened, what it could mean for them, what you have done, what they can do, and who to contact.

> On Friday 4 June we learned that some invoices could be opened by anyone with the link. Yours was one of them. It shows your name, address and what you bought. It does not show card or bank details.
>
> We closed access at 7:55 pm the same day. We are checking whether anyone opened the files.
>
> Be careful with calls that mention this order. We will never ask for an OTP.
>
> Questions: Ravi Menon, privacy@shop.example, 080-0000-0000

It has no "we take your privacy seriously". People want to know what leaked and what to do.

## By Monday, 7:40 pm

The Board gets the full report: updated facts, causes, what you did, any findings on who was responsible, how you will prevent a repeat, and a report on the notices you sent. *(Rule 7(2)(b))* You can ask for more time in writing.

[breach.js](../examples/breach.js) works out the deadline and lists the fields you have not filled in.

## Do this on a quiet day

Decide who can declare a breach at 8 pm on a Friday without waiting for approval. Name a second person for when the first is on a flight. Then run the scenario above as a drill. The first run usually shows that nobody can produce the list of affected users.

[Next: Users under 18 →](08-children.md)
