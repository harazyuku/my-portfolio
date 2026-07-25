import React from "react";
import { FaGithub, FaXTwitter, FaGlobe } from "react-icons/fa6";
import ShuffleText from "./ShuffleText";
import RightMobile from "./RightMobile";

function Right() {
  return (
    <div className="w-full max-w-md">
      <RightMobile />


      {/* --- PC表示 (lg以上) --- */}
      <div className="hidden lg:flex flex-col gap-6">
        {/* PROFILE */}
        <div className="w-full border border-white/20 bg-black/60 p-6 transition duration-300 hover:-translate-y-1">
          <h2 className="mb-5 border-b border-white/20 pb-3 text-4xl font-semibold">
            <ShuffleText>PROFILE</ShuffleText>
          </h2>
          <div className="space-y-3 text-gray-200">
            <p><ShuffleText className="text-white/60">Name :</ShuffleText> <ShuffleText>池原 優斗</ShuffleText></p>
            <p><ShuffleText className="text-white/60">Education :</ShuffleText> <ShuffleText>日本大学</ShuffleText></p>
            <p><ShuffleText className="text-white/60">Main Skills :</ShuffleText> <ShuffleText>Next.js / Laravel</ShuffleText></p>
            <p><ShuffleText className="text-white/60">Base :</ShuffleText> <ShuffleText>Japan/Tokyo</ShuffleText></p>
          </div>
        </div>

        {/* BIOGRAPHY */}
        <div className="w-full border border-white/20 bg-black/60 p-6 transition duration-300 hover:-translate-y-1">
          <h2 className="mb-5 border-b border-white/20 pb-3 text-4xl font-semibold">
            <ShuffleText>BIOGRAPHY</ShuffleText>
          </h2>
          <div className="space-y-4 leading-9 text-gray-200">
            <p><ShuffleText duration={1000}>・学生時代にゲーム制作やゲーム改造に触れたことをきっかけに、プログラミングに興味を持つ。</ShuffleText></p>
            <p><ShuffleText duration={1200}>・大学卒業後はWebエンジニアとして働きながら、Reactを中心にNext.jsやTypeScriptなどのフロントエンド技術を学習。Next.jsやLaravelを用いた個人開発にも取り組んでいます。</ShuffleText></p>
            <p><ShuffleText duration={1000}>・趣味はギターや音楽制作、イラスト、動画編集などの創作活動。</ShuffleText></p>
          </div>
        </div>

        {/* WORKS */}
        <div className="w-full border border-white/20 bg-black/60 p-6 transition duration-300 hover:-translate-y-1">
          <h2 className="mb-5 border-b border-white/20 pb-3 text-4xl font-semibold">
            <ShuffleText>WORKS</ShuffleText>
          </h2>
          <div className="space-y-4">
            <a href="https://vs-ai-xi.vercel.app/top" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 border border-white/10 p-4 transition hover:border-white/40 hover:bg-white/5">
              <FaGlobe className="text-lg" />
              <p className="text-base font-medium"><ShuffleText>論破アリーナ</ShuffleText></p>
            </a>
          </div>
        </div>

        {/* FOLLOW */}
        <div className="w-full border border-white/20 bg-black/60 p-6 transition duration-300 hover:-translate-y-1">
          <h2 className="mb-5 border-b border-white/20 pb-3 text-4xl font-semibold">
            <ShuffleText>FOLLOW</ShuffleText>
          </h2>
          <div className="flex gap-6">
            <a href="https://github.com/harazyuku" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition flex items-center gap-2">
              <FaGithub size={28} /> <ShuffleText>Github</ShuffleText>
            </a>
            <a href="https://x.com/9ny7u57uhh82683?s=11" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition flex items-center gap-2">
              <FaXTwitter size={28} /> <ShuffleText>X (Twitter)</ShuffleText>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Right
