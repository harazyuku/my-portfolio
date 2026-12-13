import HomeDesktop from '@/components/home/HomeDesktop';
import HomeMobile from '@/components/home/HomeMobile';
import Navbar from '@/components/Navbar';
import { getLastUpdate, getLatestPosts } from '@/data/posts';

// Home page: PC and mobile are separate components,
// switched by viewport width (md breakpoint = 768px).
export default function Home() {
    const latestPosts = getLatestPosts(6);
    const lastUpdate = getLastUpdate();

    return (
        <div className="retro-page">
            <Navbar />

            <main className="retro-container retro-site-frame py-2">
                <div className="md:hidden">
                    <HomeMobile latestPosts={latestPosts} />
                </div>
                <div className="hidden md:block">
                    <HomeDesktop
                        latestPosts={latestPosts}
                        lastUpdate={lastUpdate}
                    />
                </div>
            </main>

            <footer className="w-full border-t-3 border-double border-[#5d4141] bg-black px-3 py-4 text-center text-[10px] leading-5 text-[#706767]">
                推奨環境：1024×768以上 / JavaScript ON
                <br />
                無断転載禁止！リンクはご自由にどうぞ。管理人：池原優斗
                <br />
                IKEHARA PRESS © 2026 · Powered by Next.js
            </footer>
        </div>
    );
}
