# IdeaVerse
A website to manage, organise, participate and judge hackathons.
# IdeaVerse

### Innovation Challenge & Hackathon Management Platform

A KIIT E-Cell Probation Project

---

## About the Project

IdeaVerse is a platform where students can discover hackathons,
register for competitions, form teams and submit their projects.

Organisers can create and manage hackathons, while judges can
evaluate projects and provide scores.

The aim is to bring the entire hackathon process into one
platform instead of using separate forms, spreadsheets and
communication channels.

## User Roles

### Participant
- Explore upcoming hackathons.
- Register for competitions.
- Create or join teams.
- Submit projects.
- View results and leaderboards.

### Organiser
- Create and manage hackathons.
- Set rules, eligibility and deadlines.
- Manage registered teams.
- Assign judges.
- Monitor submissions and publish results.

### Judge
- View assigned hackathons.
- Review project submissions.
- Provide scores and feedback.

### Team Leader and Team Member

Team leadership is specific to each hackathon.

A participant can be a team leader in one hackathon and a
team member in another.

Team leaders can manage members, complete team registration
and submit projects on behalf of their teams.

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React.js | Frontend |
| TypeScript | Frontend language |
| Vite | Frontend development |
| Tailwind CSS | Styling |
| React Router | Navigation |
| Axios | API requests |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB Atlas | Database |
| Mongoose | Database modelling |
| JWT | Authentication |
| bcrypt | Password hashing |
| DBCode | Database management (optional) |
| Figma | UI/UX design |
| GitHub | Version control |

## Project Structure

```text
IdeaVerse/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── context/
│   │   ├── services/
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── .env.example
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

This is the planned folder structure. Some folders and files
will be added as development progresses.

## Pages and Interfaces

### Public Pages
1. Home
2. Explore Hackathons
3. Hackathon Details
4. Leaderboard and Results

### Authentication
5. Login
6. Sign Up

### Participant
7. Participant Dashboard
8. Team Registration
9. Team Workspace
10. Project Submission

### Organiser
11. Organiser Dashboard
12. Create / Edit Hackathon
13. Hackathon Management

### Judge
14. Judge Dashboard

Additional features such as invitations, profile editing,
password recovery and project evaluation will be handled
through supporting screens, tabs or modals.

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js (supported LTS version compatible with Vite)
- npm
- Git
- VS Code (recommended)
- DBCode VS Code extension (optional)

### 1. Clone the Repository

Copy the repository URL from GitHub and run:

```bash
git clone <repository-url>
cd IdeaVerse
```

### 2. Set Up the Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will normally run at:

http://localhost:5173

### 3. Set Up the Backend

Open a separate terminal from the root project folder.

```bash
cd backend
npm install
```

Once the backend server and environment variables
are configured, run:

```bash
npm run dev
```

The backend is configured to use port 5000.

http://localhost:5000

Note: The backend startup commands have been configured,
but the Express server and database connection are still
under development.

## Environment Variables

Create a `.env` file inside the backend folder once
the backend configuration is ready.

```env
PORT=5000
MONGODB_URI=
JWT_SECRET=
CLIENT_URL=http://localhost:5173
```

Contact the project lead for the required database access
and development configuration.

Never commit actual environment variables, passwords,
database connection strings or secret keys to GitHub.

Use `.env.example` to share configuration names without
including sensitive values.

## Database Management

MongoDB Atlas will be used as the cloud database,
with Mongoose for database modelling and operations.

DBCode can optionally be used within VS Code to:

- View database collections.
- Inspect stored documents.
- Run database queries.
- Manage testing data.
- Debug database-related issues.

All database schemas should be maintained through
Mongoose models in the backend.

Discuss any database structure changes with the
project lead before implementing them.

## GitHub Workflow

### Branches

- `main` - Stable version of the project.
- `develop` - Integration and testing.
- `feature/*` - Individual features and modules.
- `fix/*` - Bug fixes.

### Before Starting Work

```bash
git switch develop
git pull origin develop
git switch -c feature/your-feature-name
```

### After Completing Work

```bash
git add .
git commit -m "Add feature description"
git push -u origin feature/your-feature-name
```

Create a Pull Request targeting the `develop` branch
and request a review from the project lead.

### Keeping Your Branch Updated

```bash
git switch develop
git pull origin develop
git switch feature/your-feature-name
git merge develop
```

Resolve any merge conflicts before continuing development.

## Development Guidelines

- Do not push directly to the main branch.
- Work only on your assigned module.
- Use meaningful file and variable names.
- Keep components reusable wherever possible.
- Follow the common folder structure.
- Coordinate with your assigned designer.
- Discuss database changes before implementing them.
- Test your work before raising a Pull Request.
- Do not commit node_modules or .env files.
- Inform the team before modifying shared components.
- Understand the code you submit, including AI-generated code.
- Do not hardcode credentials or sensitive information.
- Enforce authentication and permissions on the backend.

## Design Guidelines

- Follow the common Figma design system.
- Maintain consistent colours, fonts and spacing.
- Make pages responsive across desktop and mobile.
- Include loading, empty, error and success states.
- Coordinate design changes with the development team.
- Maintain consistency across all user interfaces.

## Project Progress

### Initial Setup

- [x] Project requirements
- [x] Initial frontend setup
- [x] Tailwind CSS configuration
- [x] Backend dependencies
- [x] Backend startup commands
- [x] Repository initialisation
- [x] Project documentation

### Backend Foundation

- [ ] MongoDB Atlas configuration
- [ ] Express server setup
- [ ] MongoDB connection
- [ ] Database models
- [ ] Authentication
- [ ] Role-based permissions
- [ ] API development

### Frontend and Modules

- [ ] UI/UX designs
- [ ] Common components and layouts
- [ ] Frontend routing
- [ ] Participant module
- [ ] Team management
- [ ] Organiser module
- [ ] Judge module
- [ ] Leaderboard and results

### Final Phase

- [ ] Frontend and backend integration
- [ ] Testing and debugging
- [ ] Security review
- [ ] Deployment

## Team

Developed by the KIIT E-Cell Tech and Design probation team.

## Project Status

Currently under development.

---

KIIT E-Cell | IdeaVerse
