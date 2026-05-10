# Gator

A multi-player command line tool for aggregating RSS feeds and viewing the posts.

## Config

Create a `.gatorconfig.json` file in your home directory with the following structure:

```json
{
  "db_url": "postgres://username:@localhost:5432/database?sslmode=disable"
}
```

Replace the values with your database connection string.

## Usage

Create a new user:

```bash
npm run start register <name>
```

Add a feed:

```bash
npm run start addfeed <url>
```

Start the aggrenpm run start:

```bash
npm run start agg 30s
```

View the posts:

```bash
npm run start browse [limit]
```

There are a few other commands you'll need as well:

- `npm run start login <name>` - Log in as a user that already exists
- `npm run start users` - List all users
- `npm run start feeds` - List all feeds
- `npm run start follow <url>` - Follow a feed that already exists in the database
- `npm run start unfollow <url>` - Unfollow a feed that already exists in the database
