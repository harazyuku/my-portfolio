import type { Metadata } from 'next';
import { Calendar, Tag } from 'lucide-react';
import { marked } from 'marked';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { getPostById, posts } from '@/data/posts';

// Transplanted from hara-brog/resources/js/pages/PostShow.tsx.
// Markdown is rendered to HTML at build time with `marked`
// (the blog used a PHP MarkdownRenderer). Comments are static data;
// the posting form is disabled because there is no PHP backend.

export function generateStaticParams() {
    return posts.map((post) => ({ id: String(post.id) }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ id: string }>;
}): Promise<Metadata> {
    const { id } = await params;
    const post = getPostById(Number(id));
    return {
        title: post ? `${post.title} | IKEHARA PRESS` : 'IKEHARA PRESS',
    };
}

export default async function PostShow({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const post = getPostById(Number(id));
    if (!post) {
        notFound();
    }

    const contentHtml = await marked.parse(post.content);

    return (
        <div className="retro-page pb-20">
            <Navbar />

            <main className="retro-container mt-8">
                {/* 記事メインエリア */}
                <article className="retro-panel overflow-hidden">
                    {/* 記事のヘッダー情報 */}
                    <header className="border-b border-[#554545] p-6 md:p-10">
                        <div className="mb-6 flex flex-wrap items-center gap-4">
                            <span className="inline-flex items-center gap-1.5 border border-[#5b4545] bg-[#302222] px-2 py-1 text-xs text-[#e08a8a]">
                                <Tag size={14} />
                                {post.category}
                            </span>
                            <time className="inline-flex items-center gap-1.5 text-xs text-[#888]">
                                <Calendar size={14} />
                                {post.created_at}
                            </time>
                        </div>

                        <h1 className="mb-8 text-3xl leading-tight text-white md:text-4xl">
                            &gt;&gt; {post.title}
                        </h1>

                        <div className="flex items-center gap-3">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src="https://cdn.jsdelivr.net/gh/harazyuku/hara-brog@main/public/images/IMG_9062.jpg"
                                alt="池原優斗"
                                className="h-12 w-12 border border-[#5a4848] object-cover"
                            />
                            <div>
                                <p className="text-sm font-bold text-[#f0ebeb]">
                                    池原優斗
                                </p>
                                <p className="text-xs text-[#887e7e]">
                                    Webエンジニア見習い
                                </p>
                            </div>
                        </div>
                    </header>

                    {/* 記事本文 */}
                    <section className="p-6 md:p-10">
                        <div
                            className="markdown-body"
                            dangerouslySetInnerHTML={{ __html: contentHtml }}
                        />
                    </section>
                </article>

                {/* 著者プロフィールカード（フッター付近） */}
                <div className="retro-panel mt-10 flex flex-col items-center gap-6 p-6 md:flex-row">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="https://cdn.jsdelivr.net/gh/harazyuku/hara-brog@main/public/images/IMG_9062.jpg"
                        alt="池原優斗"
                        className="h-24 w-24 border border-[#5a4848] object-cover"
                    />
                    <div className="text-center md:text-left">
                        <h3 className="retro-heading mb-3">■ ABOUT AUTHOR</h3>
                        <p className="mb-4 leading-relaxed text-[#b5abab]">
                            ただのエンジニア。引っ越したいなぁと思って生きてる。
                            このブログは、その生存確認と学習の記録です。
                        </p>
                        <div className="flex justify-center gap-4 text-xs text-[#e26666] md:justify-start">
                            <span>PHP / Laravel</span>
                            <span>TypeScript / React</span>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
}
