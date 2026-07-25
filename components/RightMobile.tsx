"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaArrowLeft,
  FaBook,
  FaBriefcase,
  FaGithub,
  FaGlobe,
  FaShareNodes,
  FaUser,
  FaXTwitter,
} from "react-icons/fa6";
import ShuffleText from "./ShuffleText";

const menuItems = [
  { id: "profile", title: "PROFILE", icon: <FaUser /> },
  { id: "bio", title: "BIOGRAPHY", icon: <FaBook /> },
  { id: "works", title: "WORKS", icon: <FaBriefcase /> },
  { id: "follow", title: "FOLLOW", icon: <FaShareNodes /> },
] as const;

type TabId = (typeof menuItems)[number]["id"];

export default function RightMobile() {
  const [activeTab, setActiveTab] = useState<TabId | null>(null);

  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4 text-gray-200">
            <h3 className="mb-4 border-b border-white/20 pb-2 text-2xl font-bold"><ShuffleText>PROFILE</ShuffleText></h3>
            <p><ShuffleText className="block text-sm text-white/60">Name</ShuffleText> <ShuffleText>池原 優斗</ShuffleText></p>
            <p><ShuffleText className="block text-sm text-white/60">Education</ShuffleText> <ShuffleText>日本大学</ShuffleText></p>
            <p><ShuffleText className="block text-sm text-white/60">Main Skills</ShuffleText> <ShuffleText>Next.js / Laravel</ShuffleText></p>
            <p><ShuffleText className="block text-sm text-white/60">Base</ShuffleText> <ShuffleText>Japan/Tokyo</ShuffleText></p>
          </motion.div>
        );
      case "bio":
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4 leading-relaxed text-gray-200">
            <h3 className="mb-4 border-b border-white/20 pb-2 text-2xl font-bold"><ShuffleText>BIOGRAPHY</ShuffleText></h3>
            <p className="text-sm"><ShuffleText duration={1000}>・学生時代にゲーム制作やゲーム改造に触れたことをきっかけに、プログラミングに興味を持つ。</ShuffleText></p>
            <p className="text-sm"><ShuffleText duration={1200}>・大学卒業後はWebエンジニアとして働きながら、Reactを中心にNext.jsやTypeScriptなどのフロントエンド技術を学習。Next.jsやLaravelを用いた個人開発にも取り組んでいます。</ShuffleText></p>
            <p className="text-sm"><ShuffleText duration={1000}>・趣味はギターや音楽制作、イラスト、動画編集などの創作活動。</ShuffleText></p>
          </motion.div>
        );
      case "works":
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
            <h3 className="mb-4 border-b border-white/20 pb-2 text-2xl font-bold"><ShuffleText>WORKS</ShuffleText></h3>
            <a href="https://vs-ai-xi.vercel.app/top" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 border border-white/10 p-4 transition hover:border-white/40 hover:bg-white/5">
              <FaGlobe className="shrink-0 text-lg" />
              <div className="min-w-0">
                <p className="text-base font-medium"><ShuffleText>論破アリーナ</ShuffleText></p>
                <p className="text-xs text-white/50"><ShuffleText>Next.js & App Router</ShuffleText></p>
              </div>
            </a>
          </motion.div>
        );
      case "follow":
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
            <h3 className="mb-4 border-b border-white/20 pb-2 text-2xl font-bold"><ShuffleText>FOLLOW ME</ShuffleText></h3>
            <div className="grid grid-cols-1 gap-3">
              <a href="https://github.com/harazyuku" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 border border-white/10 p-3 transition hover:bg-white/5">
                <FaGithub size={24} /> <ShuffleText>Github</ShuffleText>
              </a>
              <a href="https://x.com/9ny7u57uhh82683?s=11" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 border border-white/10 p-3 transition hover:bg-white/5">
                <FaXTwitter size={24} /> <ShuffleText>X (Twitter)</ShuffleText>
              </a>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="lg:hidden">
      <AnimatePresence mode="wait" initial={false}>
        {!activeTab ? (
          <motion.div
            key="grid"
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className="group flex aspect-square flex-col items-center justify-center border border-white/20 bg-white/10 p-4 transition-all hover:border-white/40 hover:bg-white/20 active:scale-95 sm:p-6"
              >
                <div className="mb-4 text-4xl text-white transition-transform group-hover:scale-110">{item.icon}</div>
                <ShuffleText className="text-xs font-bold tracking-widest text-white">{item.title}</ShuffleText>
              </button>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="relative flex min-h-[400px] w-full flex-col border border-white/20 bg-black/60 p-6"
          >
            <button onClick={() => setActiveTab(null)} className="mb-4 flex items-center gap-2 self-end text-xs tracking-widest text-white/50 transition hover:text-white">
              <FaArrowLeft /> <ShuffleText>BACK</ShuffleText>
            </button>
            <div className="min-w-0 flex-1">{renderContent()}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
