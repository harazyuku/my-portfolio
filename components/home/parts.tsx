import InlineGif from '@/components/InlineGif';

// Shared building blocks for the PC / mobile home layouts.
// Each layout (HomeDesktop / HomeMobile) composes these differently,
// so layout changes stay inside one component instead of
// show/hide classes scattered through a single page.

const CDN = 'https://cdn.jsdelivr.net/gh/harazyuku/hara-brog@main/public/images';

export function NewsTicker({ className = '' }: { className?: string }) {
    return (
        <div className={`news-ticker ${className}`}>
            <p className="news-ticker__text pixel-title text-sm font-bold">
                <span className="news-ticker__item">
                    ★ 池原優斗による個人ニュースサイト
                </span>
                <span className="news-ticker__item">
                    ★ Web開発・上京生活・日々の出来事を不定期更新中
                </span>
                <span className="news-ticker__item">
                    ★ 最新記事は「LATEST NEWS」からどうぞ
                </span>
                <span className="news-ticker__item">
                    ★ コメント・感想お待ちしています ★
                </span>
            </p>
        </div>
    );
}

const DEV_ITEMS = [
    { label: 'PHP / Laravel', icon: 'icon-laravel-pixel.svg', delay: '' },
    {
        label: 'TypeScript / React',
        icon: 'icon-react-pixel.svg',
        delay: '[animation-delay:-.35s]',
    },
    {
        label: 'Inertia.js',
        icon: 'icon-inertia-pixel.svg',
        delay: '[animation-delay:-.7s]',
    },
];

export function DevelopmentList({ compact = false }: { compact?: boolean }) {
    return (
        <ul
            className={
                compact
                    ? 'min-w-0 flex-1 space-y-2 text-xs text-[#b5abab]'
                    : 'space-y-2 p-3 text-xs text-[#b5abab]'
            }
        >
            {DEV_ITEMS.map((item) => (
                <li
                    key={item.label}
                    className={`flex min-h-6 items-center justify-between ${compact ? 'gap-2' : 'gap-3'}`}
                >
                    <span>
                        <span className="text-[#d45353]">›</span> {item.label}
                    </span>
                    <InlineGif
                        src={`${CDN}/${item.icon}`}
                        className={`retro-float-icon size-5 shrink-0 ${item.delay}`}
                    />
                </li>
            ))}
        </ul>
    );
}

const QUICK_LINKS = [
    {
        label: 'MY GitHub',
        href: 'https://github.com/harazyuku',
        icon: 'icon-github-pixel.svg',
        delay: '[animation-delay:-1.05s]',
    },
    {
        label: 'SOURCE',
        href: 'https://github.com/harazyuku/my-portfolio',
        icon: 'icon-source-pixel.svg',
        delay: '[animation-delay:-1.4s]',
    },
];

export function QuickLinksPanel() {
    return (
        <section className="retro-panel">
            <h2 className="retro-heading">QUICK LINKS</h2>
            <div className="flex flex-col gap-2 p-3 text-xs">
                {QUICK_LINKS.map((link) => (
                    <a
                        key={link.label}
                        href={link.href}
                        className="retro-link flex min-h-6 items-center justify-between gap-3"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <span>{link.label}</span>
                        <InlineGif
                            src={`${CDN}/${link.icon}`}
                            className={`retro-float-icon size-5 shrink-0 ${link.delay}`}
                        />
                    </a>
                ))}
            </div>
        </section>
    );
}

export function ProfilePhoto({ className = '' }: { className?: string }) {
    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            src={`${CDN}/IMG_9062.jpg`}
            alt="池原優斗"
            className={`border border-[#5a4848] bg-[#111] object-cover ${className}`}
        />
    );
}

export function ProfileText() {
    return (
        <>
            <p className="mb-1 text-sm font-bold text-[#eee9e9]">池原 優斗</p>
            <p className="text-xs leading-5 text-[#aaa1a1]">
                ただのエンジニア。引っ越したいなぁと思って生きてる。
            </p>
        </>
    );
}
