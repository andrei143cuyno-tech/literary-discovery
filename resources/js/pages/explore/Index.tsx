
import { Head, router } from '@inertiajs/react';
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
    genre: string;
}

export default function Index({ books, genre }: Props) {
    const genres = ['fantasy', 'romance', 'science_fiction', 'mystery', 'history'];

    function changeGenre(newGenre: string) {
        router.get('/explore', { genre: newGenre });
    }

    return (
        <>
            <Head title="Explore Stories" />
            <MainNavigation />

            <main className="min-h-screen bg-[#faf8f4] px-6 py-12 text-[#49382D]">
                <div className="mx-auto max-w-6xl">
                    <h1 className="text-4xl font-bold">Explore Stories</h1>

                    <p className="mt-2 text-gray-600">
                        Discover books from different genres.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3">
                        {genres.map(item => (
                            <button
                                key={item}
                                onClick={() => changeGenre(item)}
                                className={`rounded-full px-5 py-2 capitalize ${
                                    genre === item
                                        ? 'bg-[#795548] text-white'
                                        : 'bg-white text-[#60452f] hover:bg-[#eee8df]'
                                }`}
                            >
                                {item.replace('_', ' ')}
                            </button>
                        ))}
                    </div>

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
                                </div>
                            </div>
                        ))}
                    </div>

                    {books.docs?.length === 0 && !books.error && (
                        <p className="mt-8 rounded-xl bg-white p-6 text-gray-500">
                            No books found in this genre.
                        </p>
                    )}
                </div>
            </main>
        </>
    );
}
