# Cuppa - Coffee Brew Log & Tasting Board

## Project Description

Brew it. Rate it. Find your next bag. Cuppa helps home brewers repeat their
best cup and find beans worth buying. It has two independent features: a
private **Brew Log** for your own brews and a public **Tasting Board** of
bean reviews.

## Author

- Sree Rachnae Shyam
- Sai Venkatesh Varun Muruganandam Murali Krishnan

## Class Link

[CS5610 Web Development, Fall 2026](https://johnguerra.co/classes/webDevelopment_online_fall_2026/)

## GitHub Repository

[shyamrachna25/cuppa (final-project-v2 branch)](https://github.com/shyamrachna25/cuppa/tree/final-project-v2)

## Live Website

https://cuppa-v2-final-project.onrender.com

Demo logins (seeded data): `demo_brewer` / `demo12345` for the Brew Log,
`demo_taster1` to `demo_taster8` / `demo12345` for the Tasting Board.

> Note: the app is hosted on a free Render instance. The first request
> after ~15 minutes of inactivity may take up to 60 seconds while the
> server wakes up.

## Video Demo

https://youtu.be/_wr20O_hBQw

## Presentation Slides

https://docs.google.com/presentation/d/1GfNU7tNbnISIFpkJhvJSrOYna_ceQ7Vm/edit?usp=sharing&ouid=100630538965045957456&rtpof=true&sd=true

## Usability Study Report

https://drive.google.com/file/d/18rzufUVzfGwuXvhLl10f6HuDP-LUJKj1/view?usp=sharing

## Project Objective

Most people who brew coffee at home change the beans, grind, ratio and
water temperature without writing anything down, so a great cup is hard to
make again. Buying new beans is also a guess, because reviews are spread
across store pages and forums. Cuppa keeps both in one place for two kinds
of coffee drinkers:

- **Maya** brews at home and wants to repeat her best cup, so she keeps a
  private **Brew Log** of every brew and its rating (Rachna's feature).
- **Leo** wants honest reviews before buying beans, so he searches the
  public **Tasting Board**, filters reviews by roaster, origin and rating,
  and sees each coffee's average rating (Varun's feature).

## Screenshots

![Cuppa app preview](https://lh3.googleusercontent.com/d/1sFtvo4vRXirFb7Gdp7LOroTTZVmqTJwo)

**Home**
![Home page](./screenshots/v2/Home.png)

**Log in**
![Log in page](./screenshots/v2/Login.png)

**My Brews**
![My Brews page](./screenshots/v2/MyBrews.png)

**Log a Brew**
![Log a Brew page](./screenshots/v2/LogBrew.png)

**Recipe Book**
![Recipe Book page](./screenshots/v2/RecipeBook.png)

**Coffee Reviews (Tasting Board)**
![Coffee Reviews page](./screenshots/v2/CoffeeReviews.png)

**My Reviews**
![My Reviews page](./screenshots/v2/MyReviews.png)

## How to Use

1. Open **Coffee Reviews** from the nav bar. Anyone can browse it without
   logging in.
2. Search by coffee, roaster or tasting note, filter by roaster, origin,
   roast level or minimum rating, and sort by newest or highest rated.
   Each card shows the coffee's average rating across all reviews.
3. **Register** or **Log in** (or use a demo account above) to write a
   review or keep a brew log.
4. Click **Write a review** to post one. **My Reviews** lists every review
   you have written, with **Edit** and **Delete** buttons.
5. Click **Log a Brew** to record a brew. On **My Brews**, search and filter
   your log by method, rating, origin or date, and switch between grid and
   list view. The banner at the top shows your best-rated brew.
6. Open **Recipe Book** to see the recipe behind your best cups for each
   method. Save the ones you like and brew them again.
7. Your own reviews and brews show **Edit** and **Delete** buttons.
   Deleting always asks you to confirm first.

---

## Tech Stack

- **Frontend:** React 19 (with Hooks), built with Vite, React Router 7,
  PropTypes, CSS Modules, Fetch API, Lucide icons
- **Fonts:** Playfair Display for headings and DM Sans for body text,
  self-hosted with Fontsource
- **Backend:** Node.js, Express (ES modules)
- **Authentication:** Passport (local strategy), `express-session`,
  sessions stored in MongoDB via `connect-mongo`, passwords hashed with
  `bcryptjs`
- **Database:** MongoDB, native Node.js driver (no Mongoose)
- **Deployment:** Render
- **Linting/Formatting:** ESLint + Prettier
- Separate `package.json` files for `backend/` and `frontend/`
- No Axios and no CORS package, since Express serves the built React app
  directly

---

## Features

### Brew Log (Rachna)

A private, per-user log of coffee brews. Only the logged-in user can see
or modify their own brews. This is enforced server-side on every route,
not just hidden in the UI.

- Create, edit, and delete brew entries: bean/roaster, origin, brew
  method, grind size, ratio, brew time, water temperature, rating (1-5),
  tasting notes, and date
- Filter the log by brew method and/or a date range
- A "Best Brew" banner automatically surfaces the single highest-rated
  entry, and updates immediately after any save or delete
- Ratings are shown and entered as coffee-cup icons rather than generic
  stars, with click-to-rate and hover preview in the logging form

### Tasting Board (Varun)

A public board of coffee bean reviews. Anyone can browse and filter it
without an account. Logging in lets you post reviews, and only a review's
author can edit or delete it (checked server-side, not just hidden in the
UI).

- Create, edit, and delete your own reviews: coffee name, roaster, origin,
  roast level, process, rating (1-5 coffee cups), tasting notes, and a
  written review
- A **My Reviews** page lists every review you have written
- Browse every review, sorted by newest or highest rated, and filter by
  roaster, origin, roast level, and minimum rating
- Search box that matches the coffee name, roaster, or tasting notes, and
  combines with the filters
- The page shows the total number of reviews, or "Showing X of Y" while a
  search or filter is on
- Each review card shows that coffee's **average rating** and review count
  across all reviews of the same coffee from the same roaster, and it
  updates after any save or delete

---

## Folder Structure

```
/
├── README.md
├── Design.md
├── LICENSE
├── .prettierrc.json
├── screenshots/                  - README screenshots (v2/ is the current UI)
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── eslint.config.js
│   ├── auth/
│   │   └── passportConfig.js     - Passport local strategy
│   ├── db/                       - one file per collection, plus the shared connection
│   │   ├── connection.js
│   │   ├── users.js
│   │   ├── brews.js
│   │   └── tastings.js
│   ├── validation/               - one file per collection
│   │   ├── user.js
│   │   ├── brew.js
│   │   └── tasting.js
│   ├── routes/                   - one Express router per feature
│   │   ├── auth.js
│   │   ├── brews.js
│   │   └── tastings.js
│   └── scripts/                  - seed scripts (see below)
│       ├── seedBrews.js
│       └── seedTastings.js
│
└── frontend/
    ├── index.html
    ├── package.json
    ├── eslint.config.js
    ├── vite.config.js
    ├── public/                   - favicon and robots.txt
    ├── scripts/                  - Playwright helper scripts (accessibility, keyboard, screenshots)
    └── src/
        ├── main.jsx
        ├── App.jsx               - all routes
        ├── styles/
        │   ├── tokens.css        - colors, fonts, spacing and other design tokens
        │   └── global.css        - shared base styles
        ├── assets/               - hero photo and background patterns
        ├── components/           - each component with its own .module.css file
        │   ├── layout/           - Layout, SiteHeader, SiteFooter, SkipLink, RequireAuth
        │   ├── ui/               - Button, Dialog, FormField, CupRating, Pagination, toasts
        │   ├── auth/             - AuthLayout, PasswordField, PasswordRequirements
        │   ├── brews/            - BrewCard, BrewRow, BrewForm, BrewFilters, BestBrew, dialogs
        │   ├── recipes/          - RecipeCard, SweetSpotCard, InsightBars, RecipeDialogs
        │   └── illustrations/    - SVG illustrations for empty states and the home page
        ├── pages/                - Home, Login, Register, MyBrews, NewBrew, EditBrew,
        │                           RecipeBook, NotFound
        ├── features/
        │   └── tastingBoard/     - the Coffee Reviews feature
        │       ├── pages/        - TastingBoardPage, ReviewEditorPage, MyReviewsPage
        │       ├── components/   - ReviewCard, ReviewFilters, ReviewForm, DeleteReviewDialog
        │       ├── services/     - reviewService (API calls) and reviewMapper
        │       ├── hooks/        - useReviews
        │       ├── data/         - roast level and process options
        │       └── utils/        - coffeeAverages
        ├── context/              - AuthContext, BrewsContext, RecipesContext, ToastContext
        ├── services/             - apiClient, authService, brewService, brewMapper, recipeService
        ├── hooks/                - useBrewSuggestions, useDebouncedValue, useDocumentTitle,
        │                           useRouteFocus
        ├── data/                 - shared constants (brew methods, grind sizes, sort options)
        └── utils/                - formatting, validation, brew stats and recipe insights
```

---

## Setup / Instructions to Build

1. Clone the repo:
   ```
   git clone https://github.com/shyamrachna25/cuppa.git
   cd cuppa
   git checkout final-project-v2
   ```
2. Install and set up the backend:
   ```
   cd backend
   npm install
   ```
   Create a `.env` file in `backend/` (never committed):
   ```
   MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/cuppa?retryWrites=true&w=majority
   SESSION_SECRET=<any long random string>
   ```
   Run it:
   ```
   node --env-file=.env server.js
   ```
3. In a second terminal, install and run the frontend:
   ```
   cd frontend
   npm install
   npm run dev
   ```
4. Open `http://localhost:5173`. Vite proxies `/api` requests to the
   backend on port 3000 during local development.

### Production build (how it runs on Render)

Express serves the built React app from `frontend/dist`, so there is one
server and no CORS:

```
cd frontend && npm install && npm run build
cd ../backend && npm install && node --env-file=.env server.js
```

Then open `http://localhost:3000`. On Render (Web Service, repo root):

- **Build command:** `cd frontend && npm install && npm run build && cd ../backend && npm install`
- **Start command:** `cd backend && npm start`
- **Environment variables:** `MONGODB_URI` and `SESSION_SECRET`, set in
  the Render dashboard, never committed

> Note: the `npm start` script (`node server.js`) does **not** include the
> `--env-file` flag, since Render injects the environment variables
> directly. When running locally, use `node --env-file=.env server.js`.

### Lint and format

```
cd backend  && npm run lint && npm run format
cd frontend && npm run lint && npm run format
```

ESLint configs live in each folder (`eslint.config.js`), and the shared
Prettier config is `.prettierrc.json` at the repo root.

---

## Authentication

Passport local strategy with sessions stored in MongoDB (`connect-mongo`),
so logins persist across server restarts and page refreshes. Passwords
are hashed with `bcryptjs`, so plain text passwords are never stored.

Every authenticated request has `req.user` available server-side
(`req.user._id`, `req.user.username`).

---

## Seed Scripts

Two scripts populate the database with synthetic data. Each is safe to
re-run, since it only clears and replaces its own demo data.

### `scripts/seedBrews.js`

Seeds **1,200 brews** for the demo account `demo_brewer` / `demo12345`,
creating the account if it doesn't exist. It only ever replaces the demo
account's own brews, never any other user's real data. Run with:

```
cd backend
node --env-file=.env scripts/seedBrews.js [count]
```

### `scripts/seedTastings.js`

Seeds **1,200 reviews** spread across 8 demo accounts (`demo_taster1` to
`demo_taster8` / `demo12345`), 12 coffees and 8 roasters, creating the
accounts if they don't exist. It only replaces reviews written by the demo
accounts, never real users' reviews. Run with:

```
cd backend
node --env-file=.env scripts/seedTastings.js [count]
```

Both scripts default to 1,200 records. Pass a smaller `count` while
testing.

---

## Data Model

```text
brews collection
  _id
  userId      string form of the owning user's ObjectId
  beanName    required
  origin      optional
  method      Pour Over, French Press, Espresso, AeroPress, Cold Brew, Other
  grindSize
  ratio       e.g. "1:16"
  brewTime    e.g. "3:30"
  waterTemp   number, °F
  rating      1-5, required
  notes
  date        required
  createdAt
```

```text
tastings collection
  _id
  userId       string form of the author's ObjectId (set by the server)
  username     author's username, shown on the card (set by the server)
  coffeeName   required
  roaster      required
  origin       optional
  rating       whole number 1-5, required
  roastLevel   optional, e.g. Light, Medium, Dark
  process      optional, e.g. Washed, Natural, Honey
  notes        flavour notes, saved as a list (the seed script saves one string)
  body         optional written review
  createdAt
  updatedAt    set when a review is edited
```

The tastings server only saves the fields above, so a client cannot set
`userId` or `username` itself.

---

## API Endpoints

| Method | Endpoint                                       | Login | Description                                          |
| ------ | ---------------------------------------------- | ----- | ---------------------------------------------------- |
| POST   | `/api/auth/register`                           | No    | Create an account, logs in immediately               |
| POST   | `/api/auth/login`                              | No    | Log in                                               |
| POST   | `/api/auth/logout`                             | No    | Log out                                              |
| GET    | `/api/auth/session`                            | No    | Check whether the current session is logged in       |
| GET    | `/api/brews?method=&start=&end=`               | Yes   | List the logged-in user's brews, optionally filtered |
| GET    | `/api/brews/best`                              | Yes   | The logged-in user's single highest-rated brew       |
| POST   | `/api/brews`                                   | Yes   | Create a brew                                        |
| PUT    | `/api/brews/:id`                               | Yes   | Update a brew (only if you own it)                   |
| DELETE | `/api/brews/:id`                               | Yes   | Delete a brew (only if you own it)                   |
| GET    | `/api/tastings?q=&roaster=&origin=&minRating=` | No    | List reviews, optionally searched and filtered       |
| GET    | `/api/tastings/averages`                       | No    | Average rating and count per coffee + roaster        |
| POST   | `/api/tastings`                                | Yes   | Post a review                                        |
| PUT    | `/api/tastings/:id`                            | Yes   | Edit a review (author only, otherwise 404)           |
| DELETE | `/api/tastings/:id`                            | Yes   | Delete a review (author only, otherwise 404)         |
| GET    | `/api/health`                                  | No    | Health check                                         |

---

## Use of GenAI Tools

We used Claude (Anthropic) for coding assistance, debugging, planning, and design guidance throughout this project, the Express fallback route for deployment, and API testing.

Model Used:
Claude (Anthropic), ChatGPT-5.6 Luna

Example Prompts used:
"Check if these files from my partner are ok to merge with our code."
"Help me check if my code satisfies the rubric of the project."
"Help me write a Readme for my project."

What was not AI assisted:
Core app architecture, MongoDB collection design, Tasting Board and Brew Log features, coffee-cup rating UI, color palette and CSS design, and Render deployment.

The final website content and design were reviewed and customized by us.

---

## Code Review

This project includes the required files and is prepared for code review
as part of the course submission.

## License

MIT - see [LICENSE](./LICENSE)
