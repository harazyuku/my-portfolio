import type { Post } from '@/data/posts';
import PostCard from './PostCard';

// Transplanted from hara-brog/resources/js/components/layout/PostsSection.tsx.
function PostsSection({ posts = [] }: { posts?: Post[] }) {
    return (
        <section className="retro-panel">
            <h2 className="retro-heading">NEWS ARCHIVE</h2>
            <div className="divide-y divide-[#413535] px-4">
                {posts.length > 0 ? (
                    posts.map((post) => <PostCard key={post.id} post={post} />)
                ) : (
                    <p className="py-12 text-center text-xs text-[#887e7e]">
                        NO DATA
                    </p>
                )}
            </div>
        </section>
    );
}

export default PostsSection;
