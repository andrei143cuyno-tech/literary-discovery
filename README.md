# Literary Discovery

## Project Overview

Literary Discovery is a web-based platform that allows users to discover books, explore different literary genres, and manage their personal reading lists.

The system uses the Open Library API to retrieve book information and provides an interactive interface for readers.

## Objectives

- Allow users to search for and discover books.
- Explore books based on different genres.
- Allow registered users to manage their personal reading lists.
- Provide a simple and responsive user interface.
- Integrate an external API into a Laravel application.
- Implement user authentication and secure CRUD operations.

## Technologies Used

- **Backend:** Laravel 13
- **Frontend:** React.js
- **SPA Framework:** Inertia.js
- **Database:** PostgreSQL
- **Styling:** Tailwind CSS
- **External API:** Open Library API
- **Development Tools:** Visual Studio Code, XAMPP, Node.js, Composer, Git, and GitHub

## Main Features

### 1. Discover Books

- Search books by title or author.
- Display book covers, authors, and publication years.
- Navigate through search results using pagination.
- Add books to the personal reading list.

### 2. Explore Stories

- Explore books by genre.
- Browse Fantasy, Romance, Science Fiction, Mystery, and History.
- Discover books based on selected literary categories.

### 3. Your Reading Journey

- Save books to a personal reading list.
- View saved books.
- Update reading status and personal notes.
- Delete saved books.
- Maintain a separate reading list for each user.

### 4. User Authentication

- Register an account.
- Log in and log out.
- Verify email addresses.
- Protect personal reading lists.
- Restrict users from modifying another user's records.
- Use authenticated sessions to protect private pages.

## API Integration

This project uses the Open Library Search API:

https://openlibrary.org/search.json

The Laravel backend retrieves book information using Laravel's HTTP Client.

The system implements:

- **API response caching:** API responses are cached for one hour (3600 seconds) to reduce repeated requests.
- **Request timeout:** Requests have a 10-second timeout to prevent the application from waiting too long.
- **Fallback data:** Backup book information is displayed when the API is unavailable.
- **Pagination:** Search results display up to 12 books per page.
- **Error handling:** The application handles API request failures without completely preventing users from accessing book information.

## Database

The project uses PostgreSQL.

### Main Database Tables

- `users` – Stores registered user information.
- `reading_entries` – Stores each user's saved books.

The `reading_entries` table contains:

- User ID
- Book key
- Book title
- Author
- Cover URL
- Personal notes
- Reading status

Each reading entry belongs to a specific user. This relationship ensures that users can manage only their own saved books.

## Installation and Setup

### Requirements

- PHP
- Composer
- Node.js and npm
- PostgreSQL
- Git

### Installation Steps

1. Clone the repository:

   ```bash
   git clone https://github.com/andrei143cuyno-tech/literary-discovery.git
   ```

2. Open the project directory:

   ```bash
   cd literary-discovery
   ```

3. Install PHP dependencies:

   ```bash
   composer install
   ```

4. Install frontend dependencies:

   ```bash
   npm install
   ```

5. Create your environment file by copying `.env.example` to `.env`.

6. Configure your PostgreSQL database connection in the `.env` file.

7. Generate the application key:

   ```bash
   php artisan key:generate
   ```

8. Run database migrations:

   ```bash
   php artisan migrate
   ```

9. Start the Laravel development server:

   ```bash
   php artisan serve
   ```

10. Open another terminal and start the frontend development server:

    ```bash
    npm run dev
    ```

11. Open the application in your browser:

    ```text
    http://127.0.0.1:8000
    ```

## Testing

The following test cases were performed during development.

| Test Case | Expected Result | Actual Result |
|---|---|---|
| User registration and login | Users can register and log in. | Passed |
| Protected Reading Journey | Logged-out users are redirected to login. | Passed |
| Book search | Relevant books are displayed. | Passed |
| Pagination | Users can navigate between search result pages. | Passed |
| Genre selection | Books related to the selected genre appear. | Passed |
| Add book | A book is saved to the reading list. | Passed |
| Update book | Reading status and notes are updated. | Passed |
| Delete book | A saved book is removed. | Passed |
| Duplicate prevention | The same book cannot be saved twice. | Passed |
| API fallback | Backup books appear when the API is unavailable. | Passed |
| Mobile responsiveness | Pages adjust to smaller screens. | Passed |
| User data isolation | Users cannot see another user's reading list. | Passed |
| Cross-user authorization | Users cannot update or delete another user's records. | Passed |

## Performance Testing

Page-load performance was measured using Chrome Developer Tools under the Network tab with the Disable cache option enabled.

| Metric | Initial Measurement | Later Measurement |
|---|---:|---:|
| Finish | 4.24 seconds | 4.03 seconds |
| DOMContentLoaded | 1.44 seconds | 1.60 seconds |
| Load | 4.22 seconds | 4.01 seconds |

### Performance Results

- Finish time improved by approximately 4.95%.
- Load time improved by approximately 4.98%.
- DOMContentLoaded increased by 0.16 seconds.

These measurements represent individual test runs. Results may vary depending on network conditions, browser performance, and other factors.

## Project Contribution

This project was developed individually.

Responsibilities include:

- Planning and designing the system.
- Developing the Laravel backend.
- Developing the React frontend.
- Integrating the Open Library API.
- Configuring the PostgreSQL database.
- Implementing user authentication.
- Implementing CRUD operations.
- Designing the user interface.
- Testing and debugging the application.
- Managing the project repository using Git and GitHub.

## AI Usage Disclosure

AI tools were used as development assistance for understanding programming concepts, troubleshooting errors, reviewing code, and improving the implementation.

The developer reviewed, tested, and integrated the project code.

## Developer

**Andrei Christian Aban**

**Course and Section:** BSIT 2 – CSIJ1

**Course:** IT 110 – Web Systems and Technologies

**GitHub Repository:** https://github.com/andrei143cuyno-tech/literary-discovery
