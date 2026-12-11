import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import PostsSection from '@/components/PostsSection';
import { getAllPosts } from '@/data/posts';

export const metadata: Metadata = {
    title: '記事一覧 | IKEHARA PRESS',
};

// Transplanted from hara-brog/resources/js/pages/Posts.tsx.
function Posts() {
    return (
        <div className="retro-page">
            <Navbar />
            <main className="retro-container py-5">
                <div className="mb-4 border border-[#3e3232] bg-black px-3 py-2 text-[11px] text-[#918686]">
                    <span className="text-[#e26666]">IKEHARA PRESS</span> / NEWS
                    ARCHIVE
                </div>
                <PostsSection posts={getAllPosts()} />
            </main>
        </div>
    );
}

export default Posts;
