# 005. Interface in English and Spanish with react-i18next

**Date:** 2026-12-11
**Status:** accepted

## Problem

The code, documentation and repository are in English, but the application should also be usable in Spanish. Decide how the interface is translated and where the line between the API and the frontend lies.

## Options

- **react-i18next:** the most common i18n library for React, with pluralization, interpolation and language detection.
- **A hand-made solution:** a dictionary and a small hook. Viable for two languages and a few screens, but dates, plurals and detection would have to be written and tested by hand.
- **Translated messages from the API:** the server decides the language and sends the text.

## Decision and reason

react-i18next, with English as the default language and the browser's `Intl` for dates and numbers. The API never sends text meant for the user: it sends stable error codes (`not_found`, `invalid_json`, `internal_error`) and the frontend translates them. That way the API stays independent of the interface and its languages (see [decision 001](001-api-con-express.md)), and adding a language only touches the frontend.

Only an explicit choice is saved. The detected browser language is not stored, so a change in the browser setting keeps being followed until the user picks a language.

## Cost

An extra dependency and its learning curve. Every piece of visible text needs a key in both files, and a test guards that both files have the same keys. The language names are written in their own language and are the same in both files.

## When I would change it

If the interface had many languages, I would add translation management (a service or a review workflow) and load each language on demand instead of bundling both. If only one language were needed, I would remove the library.
