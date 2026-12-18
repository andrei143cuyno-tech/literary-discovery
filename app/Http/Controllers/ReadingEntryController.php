<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\ReadingEntry;

class ReadingEntryController extends Controller
{

    public function index()
{
    $entries = auth()->user()->readingEntries()->get();

    return inertia('reading/Index', [
        'entries' => $entries ?? [],
    ]);
}
    public function store(Request $request)
{
    $data = $request->validate([
        'book_key' => 'required|string',
        'title' => 'required|string|max:255',
        'author' => 'nullable|string|max:255',
        'cover_url' => 'nullable|string',
        'notes' => 'nullable|string',
        'status' => 'required|string',
    ]);

    $alreadySaved = auth()->user()
        ->readingEntries()
        ->where('book_key', $data['book_key'])
        ->exists();

    if ($alreadySaved) {
        return redirect()->route('reading.index')
            ->with('message', 'This book is already in your reading list.');
    }

    auth()->user()->readingEntries()->create($data);

    return redirect()->route('reading.index')
        ->with('message', 'Book successfully added to your reading list!');
}
    // Update a reading entry
    public function update(Request $request, ReadingEntry $readingEntry)
    {
        abort_unless($readingEntry->user_id === auth()->id(), 403);

        $data = $request->validate([
            'notes' => 'nullable|string',
            'status' => 'required|string',
        ]);

        $readingEntry->update($data);

        return redirect()->route('reading.index');
    }

    // Delete a reading entry
    public function destroy(ReadingEntry $readingEntry)
    {
        abort_unless($readingEntry->user_id === auth()->id(), 403);

        $readingEntry->delete();

        return redirect()->route('reading.index');
    }
}