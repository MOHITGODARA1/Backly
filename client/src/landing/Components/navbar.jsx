function Navbar() {
    return (
        <header className="fixed top-0 left-0 z-50 w-full px-8 py-6">
            <nav className="mx-auto flex max-w-7xl items-center justify-between">
                {/* Logo */}
                <a
                    href="/"
                    className="flex items-center justify-center rounded-full bg-white h-12 w-30  gap-3"
                >
                    <img src="./logo.png" alt="Backly Logo"
                    className="h-6" />

                    <span className="text-[18px] font-medium tracking-[-0.03em] text-[#171717]">
                        Backly
                    </span>
                </a>

                {/* Navigation */}
                <div className="flex items-center gap-1 h-12 rounded-full border border-black/[0.06] bg-white p-1.5">
                    <a
                        href="#docs"
                        className="rounded-full px-6 py-3 text-[16px] text-[#404040] transition"
                    >
                        Docs
                    </a>

                    <a
                        href="#changelog"
                        className="rounded-full px-6 py-3 text-[16px] text-[#404040] transition"
                    >
                        Changelog
                    </a>

                    <a
                        href="#blog"
                        className="rounded-full px-6 py-3 text-[16px] text-[#404040] transition "
                    >
                        Blog
                    </a>

                    <a
                        href="#guide"
                        className="rounded-full px-6 py-3 text-[16px] text-[#404040] transition "
                    >
                        Guide
                    </a>

                    {/* GitHub */}
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-1 flex h-10 w-25 items-center gap-2 rounded-full bg-[#171717] px-5 py-3 text-[15px] font-medium text-white transition hover:bg-black"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="h-5 w-5"
                        >
                            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.167 6.839 9.489.5.092.682-.217.682-.483 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.455-1.157-1.11-1.465-1.11-1.465-.908-.621.069-.608.069-.608 1.004.071 1.532 1.03 1.532 1.03.892 1.529 2.341 1.087 2.91.831.091-.646.349-1.087.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844a9.6 9.6 0 012.504.337c1.909-1.294 2.748-1.025 2.748-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.744 0 .269.18.58.688.482A10.001 10.001 0 0022 12c0-5.523-4.477-10-10-10z" />
                        </svg>

                        <span>4</span>

                        <span className="text-[#f4c542]">★</span>
                    </a>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;