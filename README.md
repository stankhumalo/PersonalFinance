
# Personal Finance Budgeting

A full-stack personal finance application built with **C#, ASP.NET Core, React, and PostgreSQL**.

The application is designed to help users manage their finances through checking and savings accounts, track transactions, and manage deposits and withdrawals through a simple, responsive interface.

## Features

* Checking and savings account management
* View account balances
* Deposit money into an account
* Withdraw money from an account
* Transaction history
* Deposit and withdrawal transaction tracking
* Money transfers between accounts
* Interactive transaction history
* REST API for account operations
* React frontend connected to an ASP.NET Core backend
* Input handling and validation
* Service-based backend architecture


## Tech Stack

### Frontend

* React
* JavaScript
* HTML5
* CSS3
* Vite

### Backend

* C#
* ASP.NET Core
* REST API
* Entity Framework Core

### Database

* PostgreSQL

### DevOps

* Docker and Docker Compose
* Vercel, Render and Supabase

### Development Tools

* Git
* GitHub
* Visual Studio
* Visual Studio Code

## Project Architecture

The application follows a separation between the frontend, API, services, models, and database.

```text
React Frontend
      ↓
ASP.NET Core REST API
      ↓
Controllers
      ↓
Services
      ↓
Entity Framework Core
      ↓
PostgreSQL
```

## Current Functionality

The application currently allows users to view their accounts and account balances through the React frontend.

Account operations are handled through the ASP.NET Core API, including deposits and withdrawals.

Transactions are recorded with information such as:

* Transaction amount
* Date
* Payee
* Description
* Transaction type

The frontend communicates with the backend through REST API requests and updates the interface when account information changes.



## Project Structure

```text
PersonalFinance/
│
├── PersonalFinanceBudgeting.API/
│   ├── Controllers/
│   ├── Data/
│   ├── Migrations/
│   ├── Models/
│   ├── Services/
│   ├── Program.cs
│   └── appsettings.json
│
└── PersonalFinanceBudgeting.Frontend/
    ├── src/
    │   ├── components/
    │   ├── assets/
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    └── vite.config.js
```

## Live Demo

**[Live demo: stankhumalo-personal-finance.vercel.app](https://stankhumalo-personal-finance.vercel.app)**

> The demo uses made-up accounts. There is no login yet, so anyone with the link can try deposits, withdrawals and transfers.
> The API runs on a free Render instance that sleeps when idle, so the first load can take up to a minute.

## Running the Project

### Option 1: Docker (recommended)

The only thing you need installed is [Docker Desktop](https://www.docker.com/products/docker-desktop/).

```bash
git clone https://github.com/stankhumalo/PersonalFinance.git
cd PersonalFinance
docker compose up -d --build
```

Then open **http://localhost:3000**. This starts three containers:

| Container  | What it is                         | Address                 |
| ---------- | ---------------------------------- | ----------------------- |
| `frontend` | React app served by nginx          | http://localhost:3000   |
| `api`      | ASP.NET Core API                   | http://localhost:5144   |
| `db`       | PostgreSQL with demo accounts      | localhost:5433          |

Stop everything with `docker compose down` (add `-v` to also delete the demo data).

### Option 2: Run without Docker

Requires the .NET 8 SDK, Node.js and PostgreSQL.

```bash
# API (set your own connection string first)
cd PersonalFinanceBudgeting.API
dotnet user-secrets init
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Host=localhost;Port=5432;Database=personalfinance;Username=postgres;Password=YOUR_PASSWORD"
dotnet run

# Frontend (in another terminal)
cd PersonalFinanceBudgeting.Frontend
npm install
npm run dev
```

The frontend runs at http://localhost:5173. Database tables and demo accounts are created automatically on first start.

## Deployment

The live demo uses three free services:

```text
Vercel (React frontend)  →  Render (API in Docker)  →  Supabase (PostgreSQL)
```

### 1. Database: Supabase

1. Create a project at [supabase.com](https://supabase.com) and save the database password.
2. Click **Connect** and copy the **Session pooler** details (Render can't reach Supabase's direct connection, which is IPv6-only).
3. Build the connection string in this format:

   ```text
   Host=aws-0-REGION.pooler.supabase.com;Port=5432;Database=postgres;Username=postgres.PROJECT_REF;Password=YOUR_PASSWORD;SSL Mode=Require;Trust Server Certificate=true
   ```

   Tables and demo accounts are created by the API the first time it starts.

### 2. API: Render

1. On [render.com](https://render.com), create a **Web Service** from this GitHub repo.
2. Set **Language** to Docker and **Root Directory** to `PersonalFinanceBudgeting.API`.
3. Add these environment variables:

   | Key                                    | Value                                   |
   | -------------------------------------- | --------------------------------------- |
   | `ConnectionStrings__DefaultConnection` | the Supabase connection string above    |
   | `Cors__AllowedOrigins`                 | your Vercel URL, e.g. `https://your-app.vercel.app` |
   | `PORT`                                 | `8080`                                  |

4. Deploy, then check `https://YOUR-API.onrender.com/api/Account` returns the accounts.

The free plan sleeps when unused, so the first request after a while can take up to a minute.

### 3. Frontend: Vercel

1. On [vercel.com](https://vercel.com), import this GitHub repo.
2. Set **Root Directory** to `PersonalFinanceBudgeting.Frontend` (Vercel detects Vite).
3. Add the environment variable `VITE_API_URL` = your Render URL, e.g. `https://YOUR-API.onrender.com`.
4. Deploy. If the Vercel URL differs from what you put in `Cors__AllowedOrigins`, update it on Render.

## Future Improvements

Planned improvements include:

* User authentication
* Improved error handling
* Additional validation
* Financial summaries and analytics
* Improved responsive design
* Automated testing
* AI Chat bot (navigation and advice)

## Author

**Stanley Khumalo**

Software Engineering | C#/.NET | React | SQL | UX Design

<img width="825" height="616" alt="deposit" src="https://github.com/user-attachments/assets/3c4a823b-f381-4f4f-8f80-26dccfc9aa09" />
<img width="748" height="614" alt="personal finance" src="https://github.com/user-attachments/assets/f887a45a-9b68-459b-8186-3e5531216cf5" />

[GitHub](https://github.com/stankhumalo)
