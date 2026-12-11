# 003. PostgreSQL database

**Date:** 2026-12-10
**Status:** accepted

## Problem

Choose the project's relational database.

## Options

- **PostgreSQL.**
- **MySQL:** the one I already use.

## Decision and reason

PostgreSQL. I want to learn it. My understanding is that it is stricter with SQL syntax and that its query planner helps with complex queries, although I have not yet verified this in a project.

## How I will verify it

When building search and filters (H6), review the execution plans with `EXPLAIN ANALYZE` and write down what I learn.

## Cost

Having to learn its differences from MySQL.

## When I would change it

I would choose MySQL if the team and infrastructure already use it and there is no concrete need that justifies anything else. I would move from MySQL to PostgreSQL only after analyzing that it covers the advantages MySQL offers and also fixes its shortcomings, counting the cost of migrating.
