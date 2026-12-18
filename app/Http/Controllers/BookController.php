<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\OpenLibraryService;
use Inertia\Inertia;

class BookController extends Controller
{
    public function index(Request $request, OpenLibraryService $service)
    {
        $query = $request->input('q', 'fiction');
        $page = max(1, (int) $request->input('page', 1));

        $books = $service->searchBooks($query, $page);

        return Inertia::render('Books/Index', [
            'books' => $books,
            'query' => $query,
            'page' => $page,
        ]);
    }

    public function explore(Request $request, OpenLibraryService $service)
    {
        $genre = $request->input('genre', 'fantasy');

        $books = $service->searchBooks('subject:' . $genre, 1);

        return Inertia::render('explore/Index', [
            'books' => $books,
            'genre' => $genre,
        ]);
    }
}
