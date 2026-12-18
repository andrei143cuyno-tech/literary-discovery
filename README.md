\# Literary Discovery



\## Project Overview



Literary Discovery is a web-based platform that allows users to discover books, explore different literary genres, and manage their personal reading lists.



The system uses the Open Library API to retrieve book information and provides an interactive interface for readers.



\## Objectives



\- Allow users to search and discover books.

\- Explore books based on different genres.

\- Allow registered users to manage their reading lists.

\- Provide a simple and responsive user interface.

\- Integrate an external API into a Laravel application.



\## Technologies Used



\- \*\*Backend:\*\* Laravel 13

\- \*\*Frontend:\*\* React.js

\- \*\*SPA Framework:\*\* Inertia.js

\- \*\*Database:\*\* PostgreSQL

\- \*\*Styling:\*\* Tailwind CSS

\- \*\*External API:\*\* Open Library API

\- \*\*Development Tools:\*\* Visual Studio Code, XAMPP, Node.js, Composer



\## Main Features



\### 1. Discover Books

\- Search books by title or author.

\- Display book covers, authors, and publication years.

\- Navigate through search results using pagination.

\- Add books to the personal reading list.



\### 2. Explore Stories

\- Explore books by genre.

\- Browse Fantasy, Romance, Science Fiction, Mystery, and History.



\### 3. Your Reading Journey

\- Save books to a personal reading list.

\- View saved books.

\- Update reading status and personal notes.

\- Delete saved books.



\### 4. User Authentication

\- Register an account.

\- Log in and log out.

\- Protect personal reading lists.

\- Restrict users from modifying another user's records.



\## API Integration



This project uses the Open Library Search API:



https://openlibrary.org/search.json



The Laravel backend retrieves book information using Laravel's HTTP Client.



The system implements:

\- API response caching for one hour.

\- Request timeout handling.

\- Fallback responses when the API is unavailable.

\- Pagination with 12 books per page.



\## Database



The project uses PostgreSQL.



Main database table:

\- `users`

\- `reading\_entries`



The `reading\_entries` table stores the user's saved books, including the title, author, cover URL, notes, and reading status.



\## Installation and Setup



1\. Clone or download the repository.

2\. Install PHP dependencies:



&#x20;  `composer install`



3\. Install frontend dependencies:



&#x20;  `npm install`



4\. Create your `.env` file and configure your PostgreSQL database.

5\. Generate the application key:



&#x20;  `php artisan key:generate`



6\. Run database migrations:



&#x20;  `php artisan migrate`



7\. Start the Laravel server:



&#x20;  `php artisan serve`



8\. Start the frontend development server:



&#x20;  `npm run dev`



9\. Open the application:



&#x20;  `http://127.0.0.1:8000`



\## Testing



The following functionalities should be tested:



| Test Case | Expected Result |

|---|---|

| User registration | Account is created |

| User login | User can access the system |

| Book search | Relevant books are displayed |

| Pagination | Users can navigate between pages |

| Genre selection | Books from selected genres appear |

| Add book | Book is saved to the reading list |

| Update book | Notes and reading status are updated |

| Delete book | Book is removed from the list |

| User authorization | Users cannot modify other users' records |

| API fallback | Error message appears when API is unavailable |

| Mobile responsiveness | Pages adjust to smaller screens |



\## Project Contribution



This project was developed individually.



Responsibilities include:

\- Planning and designing the system.

\- Developing the Laravel backend.

\- Developing the React frontend.

\- Integrating the Open Library API.

\- Configuring the PostgreSQL database.

\- Implementing authentication and CRUD operations.

\- Testing and debugging the application.



\## AI Usage Disclosure



AI tools were used as development assistance for understanding programming concepts, troubleshooting errors, reviewing code, and improving the implementation.



The developer reviewed, tested, and integrated the project code.



\## Developer



Andrei Christian Aban



