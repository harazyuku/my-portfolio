import Link from 'next/link';
import LatestPostsSection from '@/components/LatestPostsSection';
import type { Post } from '@/data/posts';
import {
    DevelopmentList,
    NewsTicker,
    ProfilePhoto,
    ProfileText,
    QuickLinksPanel,
} from './parts';

// Mobile layout (below md):
// - no location bar, no WELCOME panel
// - news ticker sits above the profile photo
// - development items sit to the right of the photo
// - quick links go below the posts
export default function HomeMobile({
    latestPosts,
}: {
    latestPosts: Post[];
}) {
    return (
        <div className="space-y-3">
            <section className="retro-panel">
                <h2 className="retro-heading">プロフィール</h2>
                <div className="p-3">
                    <NewsTicker className="mb-3" />
                    <div className="flex gap-3">
                        <ProfilePhoto className="mb-3 h-28 w-28 shrink-0" />
                        <DevelopmentList compact />
                    </div>
                    <ProfileText />
                    <Link
                        href="/posts"
                        className="retro-link mt-3 inline-block text-xs"
                    >
                        View all entries »
                    </Link>
                </div>
            </section>

            <LatestPostsSection posts={latestPosts} />

            <QuickLinksPanel />
        </div>
    );
}
