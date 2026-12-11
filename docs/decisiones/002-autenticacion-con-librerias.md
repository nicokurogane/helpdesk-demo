# 002. Own authentication on top of proven libraries

**Date:** 2026-12-10
**Status:** accepted

## Problem

Login with an attempt limit and three roles (H1).

## Options

- Everything hand-made.
- Proven libraries for passwords and sessions, with our own flow.
- External service (Auth0, Clerk).

## Decision and reason

Proven libraries with our own flow. This suits systems where users' information should not be shared with third parties and more control over who gets access is needed.

## Cost

Less agility than with a service like Auth0. The security of the flow (passwords, sessions, failed attempts) is the project's responsibility and has to be tested.

## When I would change it

If the project did not require that control and speed were the priority, I would use a service like Auth0.
