'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

// Transplanted from hara-brog/resources/js/components/layout/Navbar.tsx.
// Inertia auth links (admin login/logout, post creation) were dropped
// because there is no PHP backend; nav is HOME / POSTS only.
function Navbar() {
    const pathname = usePathname();
    const isHome = pathname === '/';
    const isPosts = pathname.startsWith('/posts');
    const location = isHome ? '/index.html' : pathname;

    return (
        <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src="https://cdn.jsdelivr.net/gh/harazyuku/hara-brog@main/public/images/haikei.PNG"
                alt=""
                aria-hidden="true"
                className="retro-background"
                draggable={false}
            />
            <header className="border-y border-[#3b3030] border-t-[#8f2d2d] bg-black text-xs">
                <div className="retro-container">
                    <div className="relative flex min-h-20 flex-row items-center justify-between gap-2 border-x border-[#332828] px-3 py-2">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="https://cdn.jsdelivr.net/gh/harazyuku/hara-brog@main/public/images/mario-dancing.gif"
                            alt=""
                            aria-hidden="true"
                            className="h-14 w-auto shrink-0 object-contain sm:h-[4.5rem]"
                        />
                        <Link
                            href="/"
                            className="pixel-title absolute left-1/2 -translate-x-1/2 text-xl whitespace-nowrap text-[#f0ebeb] sm:text-2xl"
                        >
                            IKEHARA{' '}
                            <span className="text-[#d45353]">PRESS</span>
                        </Link>
                        <div className="flex items-center gap-3">
                            <div className="hidden text-right sm:block">
                                <p className="retro-blink text-[#d8b66b]">
                                    ☆ WELCOME TO MY HOMEPAGE ☆
                                </p>
                                <p className="text-[9px] text-[#898080]">
                                    personal news &amp; development journal
                                </p>
                            </div>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src="https://cdn.jsdelivr.net/gh/harazyuku/hara-brog@main/public/images/retro-tech-decoration.gif"
                                alt="パソコンの周りをLaravel、React、TypeScriptのロゴが回るレトロGIF"
                                className="mr-[-0.5rem] h-8 w-auto max-w-20 object-contain sm:mr-0 sm:h-12 sm:max-w-36"
                            />
                        </div>
                    </div>
                    <nav
                        className="-mb-px flex flex-wrap items-end gap-px border-x border-t border-[#3f3030] px-1 pt-1"
                        aria-label="メインナビゲーション"
                    >
                        <Link
                            href="/"
                            className={`press-tab${isHome ? ' bg-[#612c2c]' : ''}`}
                            aria-current={isHome ? 'page' : undefined}
                        >
                            ホーム
                        </Link>
                        <Link
                            href="/posts"
                            className={`press-tab${isPosts ? ' bg-[#612c2c]' : ''}`}
                            aria-current={isPosts ? 'page' : undefined}
                        >
                            記事一覧
                        </Link>
                        <span className="ml-auto hidden pb-2 text-[10px] text-[#766d6d] md:block">
                            STATUS: ONLINE
                        </span>
                    </nav>
                    <div className="retro-address-bar">
                        <span className="shrink-0 text-[#e26666]">
                            LOCATION:
                        </span>
                        <span className="truncate text-[#c6bebe]">
                            {location}
                        </span>
                        <span className="ml-auto hidden shrink-0 text-[#706767] sm:inline">
                            56K MODEM / UTF-8 / JS:ON
                        </span>
                    </div>
                </div>
            </header>
        </>
    );
}

export default Navbar;
