
import { Head, router, useForm } from '@inertiajs/react';
import MainNavigation from '@/components/MainNavigation';

interface Entry {
    id: number;
    book_key: string;
    title: string;
    author: string | null;
    cover_url: string | null;
    notes: string | null;
    status: string;
}

interface Props {
    entries: Entry[] | null;
    flash?: {
        message?: string;
    };
}

export default function ReadingIndex({ entries, flash }: Props) {
    const safeEntries = entries ?? [];

    const { data, setData, post, processing, reset } = useForm({
        book_key: '',
        title: '',
        author: '',
        cover_url: '',
        notes: '',
        status: 'Want to Read',
    });

    function addBook(e: React.FormEvent) {
        e.preventDefault();

        post('/reading', {
            onSuccess: () => reset(),
        });
    }

    return (
        <>
            <Head title="Reading Journey" />
            <MainNavigation />

            <main className="min-h-screen bg-[#faf8f4] px-6 py-12 text-[#49382D]">
                <div className="mx-auto max-w-6xl">
                    <h1 className="text-4xl font-bold">Your Reading Journey</h1>
                    <p className="mt-2 text-gray-600">
                        Keep track of the books you want to read.
                    </p>

                    {flash?.message && (
                        <p className="mt-5 rounded-lg bg-green-100 p-3 text-green-800">
                            {flash.message}
                        </p>
                    )}

                    <form
                        onSubmit={addBook}
                        className="mt-8 grid gap-3 rounded-xl bg-white p-6 shadow-sm"
                    >
                        <h2 className="text-xl font-bold">Add a Book</h2>

                        <input
                            value={data.book_key}
                            onChange={e => setData('book_key', e.target.value)}
                            placeholder="Book key"
                            required
                            className="rounded-lg border p-3"
                        />

                        <input
                            value={data.title}
                            onChange={e => setData('title', e.target.value)}
                            placeholder="Book title"
                            required
                            className="rounded-lg border p-3"
                        />

                        <input
                            value={data.author}
                            onChange={e => setData('author', e.target.value)}
                            placeholder="Author"
                            className="rounded-lg border p-3"
                        />

                        <input
                            value={data.cover_url}
                            onChange={e => setData('cover_url', e.target.value)}
                            placeholder="Cover URL (optional)"
                            className="rounded-lg border p-3"
                        />

                        <textarea
                            value={data.notes}
                            onChange={e => setData('notes', e.target.value)}
                            placeholder="Your notes"
                            className="rounded-lg border p-3"
                        />

                        <select
                            value={data.status}
                            onChange={e => setData('status', e.target.value)}
                            className="rounded-lg border p-3"
                        >
                            <option>Want to Read</option>
                            <option>Currently Reading</option>
                            <option>Finished</option>
                        </select>

                        <button
                            disabled={processing}
                            className="rounded-lg bg-[#795548] px-5 py-3 text-white disabled:opacity-50"
                        >
                            {processing ? 'Adding...' : 'Add Book'}
                        </button>
                    </form>

                    <div className="mt-10 grid gap-6 md:grid-cols-2">
                        {safeEntries.map(entry => (
                            <ReadingCard key={entry.id} entry={entry} />
                        ))}
                    </div>

                    {safeEntries.length === 0 && (
                        <p className="mt-8 rounded-xl bg-white p-6 text-gray-500">
                            Your reading list is empty. Add a book to get started.
                        </p>
                    )}
                </div>
            </main>
        </>
    );
}

function ReadingCard({ entry }: { entry: Entry }) {
    const { data, setData, put, processing } = useForm({
        notes: entry.notes ?? '',
        status: entry.status,
    });

    function updateBook(e: React.FormEvent) {
        e.preventDefault();
        put(`/reading/${entry.id}`);
    }

    function deleteBook() {
        if (confirm('Are you sure you want to delete this book?')) {
            router.delete(`/reading/${entry.id}`);
        }
    }

    return (
        <div className="rounded-xl bg-white p-6 shadow-sm">
            {entry.cover_url && (
                <img
                    src={entry.cover_url}
                    alt={entry.title}
                    className="mb-4 h-48 w-full rounded-lg object-contain"
                />
            )}

            <h2 className="text-xl font-bold">{entry.title}</h2>
            <p className="mt-1 text-sm text-gray-600">
                {entry.author ?? 'Unknown author'}
            </p>

            <form onSubmit={updateBook} className="mt-5 grid gap-3">
                <label className="font-medium">Reading Status</label>

                <select
                    value={data.status}
                    onChange={e => setData('status', e.target.value)}
                    className="rounded-lg border p-3"
                >
                    <option>Want to Read</option>
                    <option>Currently Reading</option>
                    <option>Finished</option>
                </select>

                <label className="font-medium">Your Notes</label>

                <textarea
                    value={data.notes}
                    onChange={e => setData('notes', e.target.value)}
                    placeholder="Write your thoughts about this book..."
                    className="min-h-24 rounded-lg border p-3"
                />

                <button
                    type="submit"
                    disabled={processing}
                    className="rounded-lg bg-[#795548] px-4 py-2 text-white disabled:opacity-50"
                >
                    {processing ? 'Saving...' : 'Update Book'}
                </button>

                <button
                    type="button"
                    onClick={deleteBook}
                    className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                >
                    Delete Book
                </button>
            </form>
        </div>
    );
}
