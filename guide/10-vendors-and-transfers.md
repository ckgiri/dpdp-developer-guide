# 10. Vendors, AI APIs and servers abroad

Look at one sign-up in a typical startup. The phone number goes to your cloud host, the SMS provider, the CRM, the analytics tool, the error tracker and a Slack channel called `#new-users`. That is six companies. You answer for what they do on your behalf. *(Section 8(1))*

## Before you add one

A processor needs a valid contract. *(Section 8(2))* It must cover security. *(Rule 6(1)(f))* These questions sort vendors quickly:

1. Can you erase one named user, by API?
2. How many hours until you tell us about a breach? You have 72 for the full report, so "within 72 hours" from them leaves you nothing.
3. Which other companies see the data?
4. Which country is it stored in?
5. What happens to it when we leave?

A vague answer to the first is the most telling.

Then ask yourself whether they need the personal field at all. Analytics works with a random ID. Error tracking works without the request body.

## AI APIs

Pasting a support ticket into an LLM prompt sends personal data to another company. Treat the provider like any other vendor: a contract, a purpose in your notice, and a clear answer on whether prompts are stored or used for training.

Better still, remove the personal data first:

```js
import { mask } from "dpdp-india";

mask("Refund ravi@okicici, call 9876543210", { style: "label" });
```

## Servers outside India

Allowed, for now, almost everywhere. The Act works by restriction: the government can name countries you may not send data to. *(Section 16)* It can also set conditions on giving data to foreign governments. *(Rule 15)*

You do not have to move to a Mumbai region because of the DPDP Act alone. Other laws can still require it. RBI's rules on payment data are stricter, and Significant Data Fiduciaries may have to keep certain data in India. *(Rule 13(4))*

Keep a country column in your vendor table, so that if a country is restricted you can find the affected vendors in one query.

[Back to contents](../README.md#contents) · [Checklist](../CHECKLIST.md)
