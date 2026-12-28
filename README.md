# Appliance Inventory Management System

A full-stack web application for managing household appliances and their owners. The system allows users to add, search, update and delete appliance records while keeping track of product details, purchase dates, warranty expiration dates and costs.

The application was developed using Next.js and React, with backend API routes handling communication between the user interface and a MySQL relational database.

## Features

- Add new appliances and register owner information.
- Search for existing appliance records.
- Update appliance details and owner information.
- Delete appliance records.
- Store product information, including brand, model number and serial number.
- Track purchase dates, warranty expiration dates and costs.
- Perform CRUD operations through backend API endpoints.
- Maintain relationships between appliances and their owners using foreign keys.

## Technologies Used

| Area | Technologies |
|------|-------------|
| Frontend | React, JavaScript, HTML, CSS |
| Backend | Next.js, API Routes |
| Database | MySQL |
| Database Connectivity | mysql2/promise |
| Development Tools | Git, GitHub, npm, ESLint |

## Application Architecture

The frontend provides separate interfaces for adding, searching, updating and deleting records. User requests are processed through Next.js API routes, which communicate with MySQL using a shared database connection pool.

Database credentials are managed through environment variables, keeping configuration separate from the application source code.

## API Endpoints

| Endpoint | Functionality |
|----------|---------------|
| `/api/add` | Add new appliance records |
| `/api/search` | Search for existing records |
| `/api/update` | Update appliance information |
| `/api/update/user` | Update owner information |
| `/api/delete` | Delete appliance records |

## Database Design

The database consists of two related tables.

### User

Stores owner information, including:

- User ID
- First and last name
- Address
- Mobile number
- Email address
- Eircode

### Appliance

Stores appliance information, including:

- Appliance ID
- User ID
- Appliance type
- Brand
- Model number
- Serial number
- Purchase date
- Warranty expiration date
- Cost

The tables are connected through a one-to-many relationship, allowing a single owner to have multiple appliances. A unique constraint on serial numbers prevents duplicate serial numbers from being stored.

## Project Structure

```text
├── lib/
│   └── db.js
├── public/
├── src/
│   └── app/
│       ├── api/
│       │   ├── add/
│       │   ├── delete/
│       │   ├── search/
│       │   └── update/
│       │       └── user/
│       ├── delete/
│       ├── search/
│       ├── update/
│       ├── globals.css
│       ├── layout.js
│       ├── page.js
│       └── page.module.css
├── appliance_demo.sql
├── package.json
├── package-lock.json
└── next.config.mjs
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/vladyslav-hordienko/Appliance-Inventory-Management-System-.git
cd Appliance-Inventory-Management-System-
```

### 2. Install dependencies

Ensure Node.js, npm and MySQL are installed.

```bash
npm ci
```

### 3. Set up the database

Create an empty MySQL database:

```sql
CREATE DATABASE Appliance;
```

Import the provided database schema and sample data:

```bash
mysql -u root -p Appliance < appliance_demo.sql
```

### 4. Configure environment variables

Create a `.env.local` file in the project root and add your local MySQL credentials.

```env
DB_HOST=localhost
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=Appliance
```

### 5. Run the application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Author

**Vladyslav Hordiienko**

BSc (Hons) Computing Science  
Griffith College Dublin

[GitHub](https://github.com/vladyslav-hordienko)
