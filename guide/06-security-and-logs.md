# 6. Security and logs

The largest penalty in the Act, up to ₹250 crore, is for failing to take reasonable security safeguards. A breach at your vendor counts as your problem too. *(Section 8(5))*

Rule 6 sets the minimum: encryption, masking or tokens; access control; access logs that someone reviews; backups; a year of log retention; security terms in vendor contracts; and the organisation to keep it all running.

Most teams have the first two. The gaps are usually in the rest.

## Your logs are a second database

You must keep logs for a year. *(Rule 6(1)(e))* Now look at what is in them:

```
POST /login {"phone":"9876543210","otp":"482913"}
```

That line now has to be stored, protected and searched when someone asks what you hold. Mask before writing. Cleaning up afterwards is much harder.

```js
import pino from "pino";
import { pinoHooks } from "dpdp-india";

const log = pino({ hooks: pinoHooks() });
```

Log the user ID instead. You can still trace a problem, and erasing the user record breaks the link.

## Can you answer "who looked at this customer?"

The Rules ask for visibility on access to personal data. *(Rule 6(1)(c))* Application logs usually record what customers did, and rarely what *staff* did. Log every admin view of a customer record: who, which record, when and from where.

Then have a person read a sample each month. Someone opening 400 profiles on a Sunday is easy to spot if anyone is looking.

## Staging

Restoring production into staging copies every customer into your least protected system. Generate fake data, or mask it during the restore. If you change one habit after reading this, make it this one.

## Backups you have restored

The Rules expect you to keep operating after data is lost. *(Rule 6(1)(d))* A backup nobody has restored is a guess. Put a restore drill in the calendar, time it and write the result down.

[Next: The first 72 hours of a breach →](07-breaches.md)
