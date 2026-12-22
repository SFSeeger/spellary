# Spellary

An open-source virtual tabletop with strong support for DnD intended for self hosting.

## Deployment

> [!NOTE]
> A value enclosed in angle brackets (`<>`) is meant to be replaced with the value described in the brackets

Create a docker-compose file containing the following setup:

```yaml
# docker-compose.yml
services:
  app:
    image: ghcr.io/sfseeger/spellary:latest
    environment:
      DATABASE_URL: 'mysql://spellary:$MARIADB_PASSWORD@db:3306/spellary'
      ORIGIN: <YOUR DOMAIN>
      BETTER_AUTH_SECRET: ${BETTER_AUTH_SECRET:?Better Auth Secret Key is required}
    ports:
      - '3000:3000'
    depends_on:
      db:
        condition: service_healthy

  db:
    image: mariadb
    restart: always
    environment:
      MARIADB_RANDOM_ROOT_PASSWORD: 1
      MARIADB_DATABASE: spellary
      MARIADB_USER: spellary
      MARIADB_PASSWORD: ${MARIADB_PASSWORD:?MariaDB password is required}
    volumes:
      - db_data:/var/lib/mysql
    healthcheck:
      test: ['CMD', 'healthcheck.sh', '--connect', '--innodb_initialized']
      start_period: 10s
      interval: 10s
      timeout: 5s
      retries: 3

volumes:
  db_data:
```

Generate a secret for Better Auth using e.g. `openssl rand -base64 32`. The `MARIADB_PASSWORD` can be set to a secure password of your choosing.

In the same directory as the `docker-compose.yml` add a `.env` file like this:

```
# .env
BETTER_AUTH_SECRET=<YOUR BETTER AUTH SECRET>
MARIADB_PASSWORD=<YOUR MARIADB PASSWORD>
```

You can then start the app using `docker compose up -d`. Spellary is now available on port **3000**.

## Development

### Prerequisites

- Node.js 24.20+ and pnpm 12.23+
- Docker Compose, for the local MariaDB database
- [prek](https://prek.j178.dev/installation/), for pre-commit checks

### Setup

Install dependencies, enable the Git hooks, and start MariaDB:

```sh
pnpm install
prek install
docker compose up -d db
```

Copy the `.env.example` into `.env`:

```sh
cp .env.example .env
```

Generate a secret for Better Auth using, for example, `openssl rand -base64 32`.
Set the value for `BETTER_AUTH_SECRET` to the generated secret.

Push the current Drizzle schema to the development database:

```sh
pnpm db:push
```

Alternatively you can run the migrations using:

```sh
pnpm db:migrate
```

Then start the app:

```sh
pnpm dev
```

Open <http://localhost:5173>. Adminer is also available at
<http://localhost:8080> after running `docker compose up -d`.

### Database changes

Use `pnpm db:push` to update a local development database directly from the
schema. For migration files, run `pnpm db:generate`, review and commit the
generated migration, then apply it with `pnpm db:migrate`.

Stop the local services with `docker compose down`. Database data is kept in a
Docker volume, so changes to the Compose database credentials do not update an
existing database. `docker compose down -v` also deletes that data.

### Checks

Pre-commit hooks check staged files. Run them manually with `prek run`, or use
`prek run --all-files` to check all tracked files.

```sh
pnpm check
pnpm lint
pnpm test
```
