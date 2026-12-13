import Link from 'next/link';
import LatestPostsSection from '@/components/LatestPostsSection';
import VisitorCounter from '@/components/VisitorCounter';
import type { Post } from '@/data/posts';
import {
    DevelopmentList,
    NewsTicker,
    ProfilePhoto,
    ProfileText,
    QuickLinksPanel,
} from './parts';

// PC layout (md and up): sidebar + welcome panel + latest posts.
export default function HomeDesktop({
    latestPosts,
    lastUpdate,
}: {
    latestPosts: Post[];
    lastUpdate: string;
}) {
    return (
        <>
            <div className="retro-location mb-3">
                <span className="text-[#e26666]">IKEHARA PRESS</span> / HOME /
                LATEST NEWS
                <span className="float-right hidden text-[#766] sm:inline">
                    LAST UPDATE: {lastUpdate}
                </span>
            </div>

            <div className="grid gap-3 md:grid-cols-[240px_minmax(0,1fr)]">
                <aside className="space-y-3 self-start">
                    <section className="retro-panel">
                        <h2 className="retro-heading">プロフィール</h2>
                        <div className="p-3">
                            <ProfilePhoto className="mb-3 aspect-square h-auto w-full" />
                            <ProfileText />
                            <Link
                                href="/posts"
                                className="retro-link mt-3 inline-block text-xs"
                            >
                                View all entries »
                            </Link>
                        </div>
                    </section>

                    <section className="retro-panel">
                        <h2 className="retro-heading">DEVELOPMENT</h2>
                        <DevelopmentList />
                    </section>

                    <QuickLinksPanel />
                </aside>

                <div className="min-w-0 space-y-3">
                    <section className="retro-panel">
                        <h1 className="retro-heading">
                            WELCOME TO IKEHARA PRESS
                        </h1>
                        <div className="p-4">
                            <NewsTicker className="mb-4" />
                            <p className="text-left text-xs text-[#b5abab]">
                                あなたは <VisitorCounter /> 人目の訪問者です。
                            </p>
                        </div>
                    </section>
                    <LatestPostsSection posts={latestPosts} />
                </div>
            </div>
        </>
    );
}
