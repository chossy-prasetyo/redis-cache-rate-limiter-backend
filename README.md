## Description

Redis implementation for caching and rate limiter

## Tech Stack

Node.js, Express.js, MySQL, Prisma, Redis

## API Specification

### with cache

Endpoint : GET /api/categories

### with rate limiter

Endpoint : GET /api/hello

Headers :
- Authorization : token

## Setup Project

```bash
# install dependencies
$ npm install

# make one database in mysql

# set DATABASE_URL at .env

# run migration & generate prisma client (+ insert migration name, ex: create_all_tables)
$ npx prisma migrate dev

# set APP_PORT at .env

# run project
$ npm run dev

# if you want data sample, run sql in insert-categories.txt & insert-token.txt at your database
```

## Additional Detail

- you can run performance test with k6 at /test directory (k6 installed required)
- `$ k6 run test/k6-test-query.js`
- that script tests category api
- see different api performance with or without cache (see api logic at src/category/category-service.js)
- about rate limiter, it installed for authenticated api, at src/middleware/auth-middleware.js
- set how many request can make by one user in a time range at src/app/rate-limiter.js