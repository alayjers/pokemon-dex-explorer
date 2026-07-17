#  Pokémon Dex Explorer

A modern, full-stack, function-driven Pokémon Explorer application built with a modular Node.js/PostgreSQL backend and a responsive, clean frontend interface. This project is structured around solid **Functional Programming (FP)** paradigms, ensuring separation of concerns, side-effect isolation, and clear configuration-driven execution.

##  Project Structure

```text
pokemon-dex-explorer/
├── poke-backend/           # Node.js + Express + PostgreSQL Backend
│   ├── db.js               # Database Connection Pool Setup
│   ├── server.js           # Server Entry & Route Handling
│   ├── .env                # Local Environment Configuration (Ignored by Git)
│   └── package.json        # Backend Dependencies
├── poke-frontend/          # Web Client Setup
│   └── index.html          # Dynamic UI Layer & API Fetch Engine
└── .gitignore              # Multi-project workspace ignore configuration
```

---

##  Step-by-Step Installation & Local Execution

###  Prerequisites
Ensure you have the following installed on your machine:
*   [Node.js](https://nodejs.org/) (v16 or higher recommended)
*   [PostgreSQL Engine](https://www.postgresql.org/) & **pgAdmin 4**

---

### Step 1: Database Setup
1. Open **pgAdmin 4** (or use your command line access client).
2. Create a new database named `poke_db`.
3. Open the **Query Tool** inside your new database and execute the initial schema query to create your tables (e.g., your pokemons and favorites schemas).
4. Run the following command inside pgAdmin's Query Tool to sync your database administrative password to your local server defaults:
   ```sql
   ALTER USER postgres WITH PASSWORD 'postgres';
   ```

---

### Step 2: Configure the Backend Environment
1. Navigate into the backend workspace folder:
   ```bash
   cd poke-backend
   ```
2. Create a file named `.env` in this directory.
3. Paste the following network and credential parameters inside `.env`:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=postgres
   DB_NAME=poke_db
   DB_PASSWORD=postgres
   ```

---

### Step 3: Initialize and Run the Server
1. While still inside the `poke-backend` folder, download the necessary framework packages:
   ```bash
   npm install
   ```
2. Start the application execution context:
   ```bash
   node server.js
   ```
3. Look for the green confirmation signals in your terminal console:
   ```text
   Checking DB Config Options: { user: 'postgres', host: 'localhost', ... }
   Server is running on port 5000
    DATABASE CONNECTED SUCCESSFULLY: 2026-07-17...
   ```

---

### Step 4: Booting up the Frontend Interface
Since the backend server exposes an origin-agnostic endpoint via standard CORS middleware controls, launching the frontend is highly accessible:
1. Open the `poke-frontend/index.html` file natively in any web browser (Double-click or drag-and-drop it into Chrome, Edge, or Firefox).
2. Alternatively, serve it locally using a modern lightweight development plugin such as *Live Server* inside VS Code.

---

##  Git Flow Development Standards

To expand this application securely while keeping it functional, modular, and production-stable, follow strict **Git Flow protocols**:

### 1. Branch Structure
*   `main`: Mirror of the stable, production-ready state. **Never commit directly to `main`.**
*   `develop`: The primary integration branch where new features converge.
*   `feature/<name>`: Temporary sandbox branches dedicated to creating unique features.

### 2. Creating a Feature Workspace
When creating a new functional module (e.g., adding user-defined custom tags to a Pokémon):
```bash
# Force sync local develop branch with remote server states
git checkout develop
git pull origin develop

# Initialize your unique, functional feature branch
git checkout -b feature/add-pokemon-tags
```

### 3. Creating Component Commit Checkpoints
Make clean, micro-focused semantic commits that isolate individual functional elements:
```bash
git add .
git commit -m "feat: implement tag association controller logic inside backend"
```

### 4. Code Integration (Merging)
When your feature component is structurally complete and fully tested:
1. Push your branch up to your remote version control provider:
   ```bash
   git push origin feature/add-pokemon-tags
   ```
2. Open a **Pull Request (PR)** on GitHub targeting the `develop` branch.
3. Once the code check passes and it is merged into `develop`, delete your local feature workspace safely:
   ```bash
   git checkout develop
   ```
