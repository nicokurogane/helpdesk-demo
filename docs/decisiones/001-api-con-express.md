# 001. Separate API with Express

**Date:** 2026-12-10
**Status:** accepted

## Problem

Choose how to build the backend: a separate API, or the whole project in Next.js.

## Options

- **React + Vite + Express:** separate frontend and backend.
- **Next.js:** a single project for both.

## Decision and reason

Express, for the flexibility it gives to build APIs without tying them to a specific implementation or stack: the API does not depend on how the frontend is built.

## Cost

More setup work than with a framework. In return, the API starts with fewer dependencies and allows customizing error handling and routing.

## When I would change it

If the scope changed: a need for SSR and for optimizing the site for SEO and discoverability, with several teams working on the project. In that case I would migrate to Next.js to get more conventions that help sustain the architecture and maintainability.
