# Classroom Access Hub

A small Node/Express website for listing teacher-approved educational resources and collecting requests for review. It intentionally does **not** proxy, fetch, relay, or unblock third-party websites.

## Run locally

```bash
npm install
npm start
```

Open http://localhost:3000.

## Deploy on Render

1. Create a new GitHub repository and upload `package.json`, `server.js`, and the `public` folder.
2. In Render, choose **New → Web Service** and connect that repository.
3. Use build command `npm install` and start command `npm start`.
4. Deploy.

## Configure approved resources

In Render → your service → **Environment**, add `APPROVED_SITES` with a JSON array. Example:

```json
[
  {"name":"Khan Academy","url":"https://www.khanacademy.org","subject":"Math","description":"Math lessons and practice."},
  {"name":"NASA","url":"https://www.nasa.gov","subject":"Science","description":"Space and Earth science resources."}
]
```

Requests submitted through the form are written to the Render service logs as `EDUCATIONAL ACCESS REQUEST` for an administrator to review. This demo does not provide persistent request storage or an authenticated admin dashboard; add those before using it for real student requests.
