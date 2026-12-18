
import { Link, usePage } from '@inertiajs/react';

export default function MainNavigation() {
    const { auth } = usePage().props;

    return (
        <nav className="border-b border-[#e9e2d8] bg-[#faf8f4] px-6 py-4">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">

                <Link
                    href="/"
                    className="text-xl font-bold text-[#60452f]"
                >
                    Literary Discovery
                </Link>

                <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-[#60452f]">

                    <Link href="/books" className="hover:text-[#98734e]">
                        Discover Books
                    </Link>

                    <Link href="/explore" className="hover:text-[#98734e]">
                        Explore Stories
                    </Link>

                    {auth.user && (
                        <Link href="/reading" className="hover:text-[#98734e]">
                            Reading Journey
                        </Link>
                    )}

                    {auth.user ? (
                        <Link href="/dashboard" className="rounded-lg bg-[#60452f] px-4 py-2 text-white hover:bg-[#493421]">
                            Dashboard
                        </Link>
                    ) : (
                        <Link href="/login" className="rounded-lg bg-[#60452f] px-4 py-2 text-white hover:bg-[#493421]">
                            Log in
                        </Link>
                    )}

                </div>
            </div>
        </nav>
    );
}
