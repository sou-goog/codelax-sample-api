# CodeLax Sample API

A sample Express.js REST API for demonstrating [CodeLax](https://github.com/sou-goog/CodeLax) AI code reviews.

This project **intentionally contains code quality issues** across security, performance, logic, and style categories — perfect for triggering comprehensive AI reviews.

## Issues to Catch

- **Security**: Hardcoded JWT secret, password hash in API responses, NoSQL injection, no rate limiting, overly permissive CORS
- **Performance**: No pagination, N+1 queries, no database indexes
- **Logic**: No input validation, missing authorization checks, negative prices allowed
- **Style**: Inconsistent naming conventions, console.log in production code

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

## Usage with CodeLax

1. Push this repo to GitHub
2. Connect it in CodeLax dashboard → Repositories
3. Create a branch, make changes, open a PR
4. Watch CodeLax analyze and review your code!
