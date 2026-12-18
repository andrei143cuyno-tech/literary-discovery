<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Cache;

class OpenLibraryService
{
    public function searchBooks($query, $page = 1)
    {
        return Cache::remember(
            'books_' . md5($query . $page),
            3600,
            function () use ($query, $page) {
                try {
                    $response = Http::timeout(10)->get(
                        'https://openlibrary.org/search.json',
                        [
                            'q' => $query,
                            'page' => $page,
                            'limit' => 12,
                        ]
                    );

                    if ($response->successful()) {
                        return $response->json();
                    }
                } catch (\Exception $e) {
                    // Continue to backup data.
                }

                return [
                    'docs' => [
                        [
                            'key' => '/works/backup-001',
                            'title' => 'Pride and Prejudice',
                            'author_name' => ['Jane Austen'],
                            'first_publish_year' => 1813,
                        ],
                        [
                            'key' => '/works/backup-002',
                            'title' => 'The Great Gatsby',
                            'author_name' => ['F. Scott Fitzgerald'],
                            'first_publish_year' => 1925,
                        ],
                        [
                            'key' => '/works/backup-003',
                            'title' => 'Frankenstein',
                            'author_name' => ['Mary Shelley'],
                            'first_publish_year' => 1818,
                        ],
                    ],
                    'numFound' => 3,
                    'error' => 'Showing backup books because the Open Library API is unavailable.',
                ];
            }
        );
    }
}
