# Finance Dashboard Backend API

A robust, role-based backend service for a financial dashboard. This API handles user authentication, financial record management, and calculates aggregate dashboard insights using MongoDB aggregation pipelines.

## 🚀 Tech Stack

* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB (Atlas)
* **ODM:** Mongoose
* **Authentication:** JSON Web Tokens (JWT) & bcryptjs

## ✨ Core Features

* **Role-Based Access Control (RBAC):** Three distinct roles (`viewer`, `analyst`, `admin`) with specific permissions.
* **Secure Authentication:** Password hashing and JWT-based auth with token blacklisting on logout.
* **Financial Records CRUD:** Full management of income and expense records (restricted by role).
* **High-Performance Aggregation:** Dashboard insights (totals, net balance) calculated at the database level for maximum efficiency.
* **Centralized Error Handling:** Consistent API responses and validation through Mongoose schemas.

## 🛠️ Local Development Setup

### 1. Clone the repository
\`\`\`bash
git clone <your-repo-url>
cd finance-dashboard-backend
\`\`\`

### 2. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 3. Environment Variables
Create a `.env` file in the root directory and add the following:
\`\`\`env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
\`\`\`

### 4. Start the Server
\`\`\`bash
# Run the application
node server.js
\`\`\`
The server will start on `http://localhost:5000`.

## 📚 API Endpoints

### Authentication & Users
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/users/register` | Public | Register a new user |
| `POST` | `/api/users/login` | Public | Authenticate user & get token |
| `POST` | `/api/users/logout` | Private | Logout user (blacklists token) |

### Financial Records
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/records` | Analyst, Admin | Get all records (supports `?type=` & `?category=` queries) |
| `POST` | `/api/records` | Admin | Create a new financial record |
| `PUT` | `/api/records/:id` | Admin | Update an existing record |
| `DELETE` | `/api/records/:id` | Admin | Delete a record |

### Dashboard Summaries
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/dashboard/summary` | Private (All Roles) | Get total income, expenses, net balance, and recent activity |

## 🏗️ Architecture Decisions & Assumptions

* **Token Invalidation:** Implemented a `TokenBlacklist` collection using MongoDB TTL indexes to automatically clear expired, logged-out tokens.
* **Data Integrity:** Used Mongoose schema validation to ensure amounts are strictly positive and transaction types are strictly 'income' or 'expense'.
* **Separation of Concerns:** Business logic is kept in controllers, database schemas in models, and routing separate to ensure the codebase remains maintainable and scalable.