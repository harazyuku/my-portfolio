import Link from 'next/link';
import type { Post } from '@/data/posts';

interface PostCardProps {
    isNew?: boolean;
    post: Post;
}

// Transplanted from hara-brog/resources/js/components/ui/PostCard.tsx.
// Admin Edit/Delete buttons were dropped (no PHP backend / auth).
function PostCard({ isNew = false, post }: PostCardProps) {
    return (
        <article className="group grid gap-2 py-3 sm:grid-cols-[56px_minmax(0,1fr)]">
            <div className="hidden h-12 w-12 place-items-center border-3 border-double border-[#624747] bg-[#110e0e] text-xl text-[#b84b4b] sm:grid">
                {post.has_icon && post.icon_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={post.icon_url}
                        alt=""
                        className="h-full w-full object-cover"
                    />
                ) : (
                    post.title.slice(0, 1)
                )}
            </div>
            <div className="min-w-0">
                <div className="mb-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] text-[#887e7e]">
                    <span className="border border-[#573f3f] bg-[#302222] px-1.5 py-0.5 text-[#e08a8a]">
                        {post.category}
                    </span>
                    <time>{post.created_at}</time>
                </div>
                <h3 className="mb-1 truncate text-sm font-bold">
                    <Link href={`/posts/${post.id}`} className="retro-link">
                        {post.title}
                    </Link>
                    {isNew && <span className="retro-new">NEW!</span>}
                </h3>
                <p className="line-clamp-2 text-xs leading-5 text-[#aaa1a1]">
                    {post.content}
                </p>
            </div>
        </article>
    );
}

export default PostCard;
