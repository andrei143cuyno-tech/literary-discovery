
import { Head, Link, usePage } from '@inertiajs/react';
import { dashboard, login, register } from '@/routes';

export default function Welcome() {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Literary Discovery" />

            <div className="min-h-screen bg-[#faf8f4] text-[#29251f]">
                <header className="border-b border-[#e9e2d8] bg-[#faf8f4]">
                    <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
                        <Link href="/" className="text-xl font-bold tracking-tight text-[#60452f]">
                            Literary Discovery
                        </Link>

                        <div className="flex items-center gap-3">
                            {auth.user ? (
                                <>
                                    <Link href="/books" className="hidden text-sm font-medium hover:text-[#98734e] sm:block">
                                        Discover Books
                                    </Link>
                                    <Link
                                        href={dashboard()}
                                        className="rounded-lg bg-[#60452f] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#493421]"
                                    >
                                        Dashboard
                                    </Link>
                                </>
                            ) : (
                                <>
                                    <Link href={login()} className="rounded-lg px-4 py-2 text-sm font-medium hover:bg-[#eee8df]">
                                        Log in
                                    </Link>
                                    <Link
                                        href={register()}
                                        className="rounded-lg bg-[#60452f] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#493421]"
                                    >
                                        Get Started
                                    </Link>
                                </>
                            )}
                        </div>
                    </nav>
                </header>

                <main>
                    <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
                        <div>
                            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#98734e]">
                                Your next chapter begins here
                            </p>

                            <h1 className="max-w-xl text-5xl font-bold leading-tight tracking-tight md:text-6xl">
                                Discover stories. Explore new worlds.
                            </h1>

                            <p className="mt-6 max-w-lg text-lg leading-8 text-[#756d63]">
                                Find books, discover authors, and create your own
                                reading journey. A place for every curious reader.
                            </p>

                            <div className="mt-9 flex flex-wrap gap-4">
                                <Link
                                    href="/books"
                                    className="rounded-lg bg-[#60452f] px-6 py-3 font-medium text-white transition hover:bg-[#493421]"
                                >
                                    Explore Books
                                </Link>

                                {!auth.user && (
                                    <Link
                                        href={register()}
                                        className="rounded-lg border border-[#cfc3b5] px-6 py-3 font-medium hover:bg-[#eee8df]"
                                    >
                                        Join Our Community
                                    </Link>
                                )}
                            </div>
                        </div>

                        <div className="rounded-3xl bg-[#e9dfd1] p-8 md:p-12">
                            <div className="mx-auto max-w-sm rounded-xl bg-[#faf8f4] p-8 shadow-xl">
                                <div className="mb-8 flex items-center justify-between">
                                    <span className="text-sm font-semibold text-[#98734e]">
                                        THE READING ROOM
                                    </span>
                                    <span className="text-2xl">✦</span>
                                </div>

                                <div className="space-y-4">
                                    <div className="h-40 rounded-lg bg-[#60452f] p-6 text-white">
                                        <p className="text-xs uppercase tracking-widest text-[#e9d8c5]">
                                            Open a book
                                        </p>
                                        <h2 className="mt-5 text-3xl font-bold">
                                            A world of stories awaits.
                                        </h2>
                                    </div>

                                    <div className="grid grid-cols-3 gap-3">
                                        <div className="h-24 rounded-lg bg-[#b58d69]" />
                                        <div className="h-24 rounded-lg bg-[#d4bda2]" />
                                        <div className="h-24 rounded-lg bg-[#8b735d]" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section id="discover" className="bg-white px-6 py-20">
                        <div className="mx-auto max-w-7xl">
                            <div className="mb-12 text-center">
                                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#98734e]">
                                    Explore and discover
                                </p>
                                <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                                    Your literary journey starts here
                                </h2>
                                <p className="mx-auto mt-4 max-w-2xl text-[#756d63]">
                                    Explore books, learn about their authors,
                                    and keep track of the stories that inspire you.
                                </p>
                            </div>

                            <div className="grid gap-6 md:grid-cols-3">
                                <Link href="/books" className="rounded-2xl border border-[#e9e2d8] bg-[#faf8f4] p-8 transition hover:-translate-y-1 hover:shadow-md">
                                    <div className="text-3xl">📚</div>
                                    <h3 className="mt-5 text-xl font-bold">01. Discover Books</h3>
                                    <p className="mt-3 leading-7 text-[#756d63]">
                                        Search and explore books from the Open Library public API.
                                    </p>
                                    <p className="mt-5 font-semibold text-[#795548]">Browse books →</p>
                                </Link>

                                <Link href="/explore" className="rounded-2xl border border-[#e9e2d8] bg-[#faf8f4] p-8 transition hover:-translate-y-1 hover:shadow-md">
                                    <div className="text-3xl">✍️</div>
                                    <h3 className="mt-5 text-xl font-bold">02. Explore Stories</h3>
                                    <p className="mt-3 leading-7 text-[#756d63]">
                                        Learn about authors, genres, publication years, and book details.
                                    </p>
                                    <p className="mt-5 font-semibold text-[#795548]">Explore stories →</p>
                                </Link>

                                <Link href={auth.user ? '/reading' : register()} className="rounded-2xl border border-[#e9e2d8] bg-[#faf8f4] p-8 transition hover:-translate-y-1 hover:shadow-md">
                                    <div className="text-3xl">📖</div>
                                    <h3 className="mt-5 text-xl font-bold">03. Your Reading Journey</h3>
                                    <p className="mt-3 leading-7 text-[#756d63]">
                                        Save favorite books and manage your personal reading notes.
                                    </p>
                                    <p className="mt-5 font-semibold text-[#795548]">View reading list →</p>
                                </Link>
                            </div>
                        </div>
                    </section>

                    <section className="px-6 py-20 text-center">
                        <div className="mx-auto max-w-3xl">
                            <h2 className="text-3xl font-bold md:text-4xl">
                                Every book opens a new world.
                            </h2>
                            <p className="mt-5 leading-7 text-[#756d63]">
                                Start discovering stories and build a reading
                                collection that is uniquely yours.
                            </p>

                            <div className="mt-8">
                                <Link
                                    href={auth.user ? '/books' : register()}
                                    className="inline-block rounded-lg bg-[#60452f] px-7 py-3 font-medium text-white hover:bg-[#493421]"
                                >
                                    {auth.user ? 'Explore Books' : 'Create Your Account'}
                                </Link>
                            </div>
                        </div>
                    </section>
                </main>

                <footer className="border-t border-[#e9e2d8] px-6 py-7 text-center text-sm text-[#756d63]">
                    © {new Date().getFullYear()} Literary Discovery. Built for readers.
                </footer>
            </div>
        </>
    );
}
