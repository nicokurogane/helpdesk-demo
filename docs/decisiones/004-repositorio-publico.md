# 004. Public repository from the start

**Date:** 2026-12-10
**Status:** accepted

## Problem

Decide when to make the repository public.

## Options

- From the start.
- At the end of phase 2, with the first deployed version.

## Decision and reason

From the start, so the whole process is visible: decisions, PRs and CI.

## Cost

Stumbles are visible, and a secret pushed by mistake would be exposed. A `.env` file is never committed.

## When I would change it

If the project came to handle real data or code that cannot be published.
