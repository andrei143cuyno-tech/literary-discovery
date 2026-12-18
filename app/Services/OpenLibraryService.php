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
                    // Use fallback if the API is unavailable.
                }

                return [
                    'docs' => [],
                    'numFound' => 0,
                    'error' => 'Books are temporarily unavailable.',
                ];
            }
        );
    }
}
