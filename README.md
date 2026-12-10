# The Inner Circle

_Not everyone belongs._

The Inner Circle is a private members club built as a full-stack web application for the [Members Only project](https://www.theodinproject.com/lessons/node-path-nodejs-members-only) in The Odin Project's Node.js curriculum.

Anyone can read the conversations, but only authenticated users can publish messages. Club members can discover the authors and publication dates, while administrators can also moderate the conversations by deleting messages.

## Live demo

  [LIVE DEMO][https://the-inner-circle-fzz3.onrender.com/]

## Features

- User registration with email, password confirmation and server-side validation.
- Secure password hashing with bcryptjs and email/password authentication with Passport.js.
- Login, logout and persistent sessions stored in PostgreSQL.
- Membership and administrator access through separate secret passcodes.
- Public message feed, with author names and timestamps visible only to club members.
- Message creation for authenticated users and deletion restricted to administrators.
- Server-side authorization middleware for protected routes.
- Success, error and informational feedback, including session-based flash messages after redirects.
- Responsive dark green and gold interface, reusable EJS partials and custom error pages.

## Access levels

| Permission                  | Visitor | Registered user | Club member | Administrator |
| --------------------------- | :-----: | :-------------: | :---------: | :-----------: |
| Read messages               |   Yes   |       Yes       |     Yes     |      Yes      |
| Publish messages            |   No    |       Yes       |     Yes     |      Yes      |
| View authors and timestamps |   No    |       No        |     Yes     |      Yes      |
| Join the club               |   No    |       Yes       |      —      |       —       |
| Become an administrator     |   No    |       No        |     Yes     |       —       |
| Delete messages             |   No    |       No        |     No      |      Yes      |

New accounts have neither membership nor administrator privileges. To become an administrator, a user must first join the club and then enter a separate administrator passcode. Both access levels are enforced on the server, not just through the interface.

## Tech stack

| Technology                            | Purpose                                           |
| ------------------------------------- | ------------------------------------------------- |
| Node.js                               | JavaScript runtime                                |
| Express.js                            | Web server, routing and middleware                |
| PostgreSQL and node-postgres (`pg`)   | Relational database and parameterized SQL queries |
| EJS                                   | Server-side templates                             |
| Passport.js and Passport Local        | Email/password authentication                     |
| bcryptjs                              | Password hashing and comparison                   |
| express-session and connect-pg-simple | Persistent session management                     |
| express-validator                     | Input validation and sanitization                 |
| dotenv                                | Environment variable configuration                |
| HTML5 and CSS3                        | Responsive user interface                         |

## Project structure

The application follows an MVC-style architecture, separating routing, business logic, database queries and presentation.

```text
├── app.js
├── config/
│   └── passport.js
├── controllers/
│   ├── authController.js
│   ├── indexController.js
│   ├── membershipController.js
│   └── messageController.js
├── db/
│   ├── pool.js
│   ├── populateDb.js
│   ├── userQueries.js
│   └── messageQueries.js
├── middleware/
│   ├── authMiddleware.js
│   ├── feedback.js
│   └── validators.js
├── routes/
│   ├── authRouter.js
│   ├── indexRouter.js
│   ├── membershipRouter.js
│   └── messageRouter.js
├── views/
│   ├── partials/
│   ├── index.ejs
│   ├── sign-up.ejs
│   ├── login.ejs
│   ├── join-club.ejs
│   ├── join-admin.ejs
│   ├── new-message.ejs
│   └── error.ejs
├── public/
│   ├── css/style.css
│   └── images/monogram.svg
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Database design

The application uses two main tables:

| Table      | Fields                                                                                           |
| ---------- | ------------------------------------------------------------------------------------------------ |
| `users`    | `id`, `first_name`, `last_name`, `email`, `password_hash`, `is_member`, `is_admin`, `created_at` |
| `messages` | `id`, `user_id`, `title`, `content`, `created_at`                                                |

A one-to-many relationship links each user to their messages through `messages.user_id`, which references `users.id`. A SQL `JOIN` retrieves author information, and messages are ordered from newest to oldest. Author and timestamp data are removed from the homepage view data for visitors and non-members.

An additional session table is created automatically by `connect-pg-simple` when needed.

## Getting started

### Prerequisites

- Node.js and npm
- PostgreSQL
- Git (if cloning the repository)

### 1. Install dependencies

Open a terminal in the project directory after cloning or downloading the repository.

```bash
npm install
```

### 2. Create the database

Create a PostgreSQL database named `innercircle`, using a PostgreSQL account with the appropriate permissions.

```bash
psql
```

```sql
CREATE DATABASE innercircle;
```

Exit psql with `\q`.

### 3. Configure environment variables

Copy the example environment file:

```bash
cp .env.example .env
```

Update `.env` with your own configuration:

```env
PORT=3000
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/innercircle
SESSION_SECRET=your_random_session_secret
MEMBER_SECRET=your_membership_passcode
ADMIN_SECRET=your_administrator_passcode
```

| Variable         | Description                                           |
| ---------------- | ----------------------------------------------------- |
| `PORT`           | HTTP server port (defaults to 3000)                   |
| `DATABASE_URL`   | PostgreSQL connection string                          |
| `SESSION_SECRET` | Secret used to sign session cookies                   |
| `MEMBER_SECRET`  | Passcode required to join the club                    |
| `ADMIN_SECRET`   | Separate passcode required to become an administrator |

Generate a random session secret with Node.js:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Use different membership and administrator passcodes. Never commit the real `.env` file or share its secret values.

### 4. Initialize the database tables

```bash
node db/populateDb.js
```

This creates the `users` and `messages` tables if they do not already exist. It does not insert demo accounts or messages.

### 5. Start the application

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Application routes

| Method     | Endpoint               | Access              |
| ---------- | ---------------------- | ------------------- |
| GET        | `/`                    | Public              |
| GET / POST | `/sign-up`             | Public              |
| GET / POST | `/log-in`              | Public              |
| POST       | `/log-out`             | Authenticated users |
| GET / POST | `/join-club`           | Authenticated users |
| GET / POST | `/join-admin`          | Club members        |
| GET / POST | `/messages/new`        | Authenticated users |
| POST       | `/messages/:id/delete` | Administrators      |

## Testing

The project uses manual functional testing. The following checklist can be used to verify the application locally:

- Register with valid details and reject invalid or duplicate emails and mismatched passwords.
- Verify that passwords are stored as hashes, not plain text.
- Log in, refresh the page to verify session persistence, and log out.
- Check that visitors can read messages but cannot publish them.
- Check that registered non-members can publish messages without seeing author names or dates.
- Verify correct and incorrect membership and administrator passcodes.
- Confirm that non-members cannot promote themselves to administrator, including through direct POST requests.
- Confirm that visitors, registered users and non-admin members cannot delete messages through direct POST requests.
- Verify that administrators can delete messages and receive appropriate feedback.
- Check form errors, flash messages and responsive layouts.

The project does not currently include an automated integration test suite. The final UI and feedback update should be retested against the running application and database before deployment.

## Security considerations

Passwords are hashed with bcryptjs, SQL queries are parameterized, and protected routes enforce authentication and role-based authorization. Session cookies use `HttpOnly` and `SameSite=Lax`. Sensitive configuration is stored in environment variables, and user-generated text is escaped by EJS.

This is an educational application, not a production-ready authentication system. Dedicated CSRF protection, rate limiting and production HTTPS cookie/proxy configuration are not implemented. These should be addressed before using the application with real users.

## Deployment

Planned deployment:

- **Render** — Node.js / Express application hosting.
- **Neon** — hosted PostgreSQL database.

For deployment, configure the hosted database connection and secrets as environment variables, initialize the database tables against the hosted database, and use `npm start` as the application's start command. Keep production secrets out of the repository and verify authentication, session persistence and permissions after deployment.

## What I learned

Building The Inner Circle provided hands-on experience with:

- Implementing authentication using Passport.js and bcryptjs.
- Understanding the difference between authentication and authorization.
- Persisting sessions in PostgreSQL and using serialization and deserialization.
- Designing relational database schemas and using SQL joins.
- Creating reusable authorization middleware and validating forms with custom validators.
- Organizing a full-stack Express application using MVC principles.
- Testing access restrictions through direct HTTP requests, rather than relying on hidden interface controls.
- Integrating reusable EJS layouts and session-based user feedback.

## Author

**Alex Mate** — developed as part of [The Odin Project](https://www.theodinproject.com/).

The interface and feedback integration were developed with AI assistance.
