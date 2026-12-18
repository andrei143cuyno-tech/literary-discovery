
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import MainNavigation from '@/components/MainNavigation';

interface Book {
    key: string;
    title: string;
    author_name?: string[];
    first_publish_year?: number;
    cover_i?: number;
}

interface Props {
    books: {
        docs: Book[];
        numFound: number;
        error?: string;
    };
    query: string;
    page: number;
}

export default function Index({ books, query, page }: Props) {
    const [search, setSearch] = useState(query);

    function searchBooks(e: React.FormEvent) {
        e.preventDefault();
        router.get('/books', { q: search, page: 1 });
    }

    function changePage(newPage: number) {
        router.get('/books', { q: query, page: newPage });
    }

    function saveBook(book: Book) {
        router.post('/reading', {
            book_key: book.key,
            title: book.title,
            author: book.author_name?.[0] ?? '',
            cover_url: book.cover_i
                ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                : '',
            notes: '',
            status: 'Want to Read',
        });
    }

    return (
        <>
            <Head title="Discover Books" />
            <MainNavigation />

            <main className="min-h-screen bg-[#faf8f4] px-6 py-12 text-[#49382D]">
                <div className="mx-auto max-w-6xl">
                    <h1 className="text-4xl font-bold">Discover Books</h1>

                    <p className="mt-2 text-gray-600">
                        Find your next favorite story.
                    </p>

                    <form onSubmit={searchBooks} className="mt-8 flex gap-3">
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search books or authors..."
                            className="w-full rounded-xl border border-[#D8C7B5] bg-white px-4 py-3 outline-none"
                        />

                        <button
                            type="submit"
                            className="rounded-xl bg-[#795548] px-6 py-3 text-white hover:bg-[#604236]"
                        >
                            Search
                        </button>
                    </form>

                    {books.error && (
                        <p className="mt-6 text-red-600">{books.error}</p>
                    )}

                    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {books.docs?.map(book => (
                            <div
                                key={book.key}
                                className="overflow-hidden rounded-2xl bg-white shadow-sm"
                            >
                                {book.cover_i ? (
                                    <img
                                        src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                                        alt={book.title}
                                        className="h-64 w-full bg-[#F4EDE5] object-contain p-4"
                                    />
                                ) : (
                                    <div className="flex h-64 items-center justify-center bg-[#F4EDE5] text-gray-500">
                                        No cover available
                                    </div>
                                )}

                                <div className="p-5">
                                    <h2 className="font-bold">{book.title}</h2>

                                    <p className="mt-2 text-sm text-gray-600">
                                        {book.author_name?.[0] ?? 'Unknown author'}
                                    </p>

                                    <p className="mt-1 text-sm text-gray-500">
                                        {book.first_publish_year ?? 'Year unknown'}
                                    </p>

                                    <button
                                        type="button"
                                        onClick={() => saveBook(book)}
                                        className="mt-4 w-full rounded-xl bg-[#795548] px-4 py-2 text-white hover:bg-[#604236]"
                                    >
                                        Add to My Reading List
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-10 flex items-center justify-center gap-5">
                        <button
                            disabled={page <= 1}
                            onClick={() => changePage(page - 1)}
                            className="rounded-lg bg-[#795548] px-5 py-2 text-white disabled:opacity-40"
                        >
                            Previous
                        </button>

                        <span>Page {page}</span>

                        <button
                            disabled={!books.docs?.length || page * 12 >= books.numFound}
                            onClick={() => changePage(page + 1)}
                            className="rounded-lg bg-[#795548] px-5 py-2 text-white disabled:opacity-40"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </main>
        </>
    );
}
