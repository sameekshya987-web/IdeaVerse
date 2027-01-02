# IdeaVerse
A website to manage, organise, participate and judge hackathons.

## Local development

The backend uses Express, Mongoose, MongoDB, bcrypt and JWT. Create `backend/.env`
from `backend/.env.example`, set `MONGODB_URI` and generate a private `JWT_SECRET`
with the command in the example file. Keep `.env` private. From `backend`, run
`npm ci`, `node scripts/initDB.js` and `npm run dev`; from `frontend`, run
`npm ci` and `npm run dev`.

Authentication is available at `POST /api/auth/signup`, `POST /api/auth/login`,
`GET /api/auth/me` and `POST /api/auth/logout`. Browser sessions use an HttpOnly,
SameSite=Strict cookie, and state-changing API requests reject a mismatched Origin.
Public signup creates participant accounts only; elevated
organizer and judge access must be provisioned by trusted server-side workflows.
For deployment, keep the frontend and API on the same site; cross-site cookie
deployments need an explicit CSRF protection strategy before relaxing SameSite.

The frontend remains a Vite scaffold for now; it is not yet connected to these
authentication endpoints.

Authentication implementation lives in `backend/auth/`; shared middleware,
environment loading and database configuration remain in their backend folders.
