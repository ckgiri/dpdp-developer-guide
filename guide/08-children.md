# 8. Users under 18

A 17-year-old signing up for your app is a child under this Act. You need verifiable consent from a parent **before** you process her data. *(Section 9(1))* You also cannot track her, monitor her behaviour or aim ads at her. *(Section 9(3))* The penalty goes up to ₹200 crore.

If your app is built for 25-year-olds, you may still have users who are 16.

## Asking for age

Ask everyone the same neutral question. "Are you over 18? Yes / No" tells people which answer opens the door. A date of birth field does not.

If someone enters 2011 and then goes back to try 1999, do not simply accept the second answer.

## Verifying the parent

You must check that the person is an adult who can be identified. *(Rule 10)* There are two routes:

- **You already know them.** The parent has an account with reliable identity and age details. Confirm those.
- **You do not.** The parent gives details voluntarily, or shares a virtual token from an authorised entity, for example through a Digital Locker service provider.

The Rules describe the token without giving a technical specification. Check what the provider offers today before you design around it.

A tick box saying "I am the parent" fits neither route. An OTP to a phone number shows that someone holds the phone. It does not show that they are an adult.

Store the outcome, `adult_verified, method, time`, and avoid keeping the ID document itself.

## While you wait for the parent

You need some way to reach the parent, and you should hold as little as possible until they answer. Keep the pending request short-lived, and erase it if nobody replies in a few days.

## When consent is given

Turn off behavioural analytics, recommendations based on tracking, ad identifiers and session replay for that account. A single `is_minor` flag, checked in one place, is easier to get right than a dozen conditions.

At 18 she is an adult and the account needs her own consent. Schedule that.

## Exemptions

Healthcare providers, schools, crèches and school transport have limited exemptions. So do a few purposes, including email-only accounts and checking that a user is not a child. *(Rule 12, Fourth Schedule)* Each has conditions, so read the exact entry.

If a user has a disability and a lawful guardian, the guardian consents, and you verify their appointment. *(Rule 11)*

[Next: The users you already have →](09-existing-users.md)
