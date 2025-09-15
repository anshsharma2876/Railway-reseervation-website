# Labour Management System

This is a full-stack web application for a Labour Management System. It allows customers to book various types of labour, and for labour providers and material dealers to manage their services.

## Project Architecture

The project is divided into three main parts:

-   **Frontend**: A client-side application built with vanilla HTML, CSS, and JavaScript. It is responsible for the user interface and for interacting with the backend API.
-   **Backend**: A Node.js/Express.js server that provides a RESTful API for the frontend. It handles business logic, authentication, and communication with the database.
-   **Database**: A SQLite database that stores all the application data, including users, labour categories, bookings, etc.

## Project Structure

- `backend/`: Contains the Node.js/Express.js server, API routes, controllers, models, and other backend-related files.
- `frontend/`: Contains the client-side HTML, CSS, and JavaScript files.
- `database/`: Contains the SQLite database file (`database.db`), schema definition (`schema.sql`), and seed data (`seeds.sql`).

## Database Schema

The database schema is defined in `database/schema.sql` and consists of the following tables:

-   `users`: Stores user information, including their role (customer, labour, or dealer).
-   `labour_categories`: A list of all available labour categories.
-   `labour_profiles`: Stores detailed profiles for labour users.
-   `dealer_profiles`: Stores detailed profiles for dealer users.
-   `bookings`: Manages bookings made by customers.
-   `payments`: Tracks payments for bookings.
-   `reviews`: Stores customer reviews for completed bookings.

## Setup and Installation

To get the project up and running on your local machine, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-folder>
    ```

2.  **Install backend dependencies:**
    ```bash
    cd backend
    npm install
    ```

3.  **Initialize the database:**
    This will create a `database.db` file in the `database` directory and populate it with initial data.
    ```bash
    npm run db:init
    ```

4.  **Start the backend server:**
    The server will run on `http://localhost:3000`.
    ```bash
    npm start
    ```

5.  **Open the frontend:**
    Open the `frontend/index.html` file in your web browser.

## API Endpoints

The backend provides the following API endpoints:

### Auth
-   `POST /api/auth/register`: Register a new user.
-   `POST /api/auth/login`: Login a user and get a JWT.

### Labour
-   `GET /api/labour/categories`: Get all labour categories.
-   `GET /api/labour/category/:categoryId`: Get all labour users in a specific category.
-   `GET /api/labour/profile/:userId`: Get the profile of a specific labour user.

### Dealers
-   `GET /api/dealers`: Get all dealers.
-   `GET /api/dealers/profile/:userId`: Get the profile of a specific dealer.

### Bookings
-   `POST /api/bookings`: Create a new booking (requires authentication).
-   `GET /api/bookings/customer`: Get all bookings for the logged-in customer (requires authentication).
-   `GET /api/bookings/labour`: Get all bookings for the logged-in labour user (requires authentication).
