import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "方寸之间：城市营造师",
  description:
    "在浏览器里直接运行的三维城市规划模拟教学游戏：Three.js 实时渲染、六关教学关卡、自由建造与城市更新实战。",
};

/**
 * 游戏本体是独立的 Vite 静态产物（public/games/city-maker），
 * 这里用全屏 iframe 承载，避免和博客的导航、播放器互相干扰。
 */
export default function CityMakerPage() {
  const gameUrl = asset("/games/city-maker/index.html");

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-[#1b1a17]">
      <div className="flex h-10 shrink-0 items-center gap-3 border-b border-white/10 bg-[#23211d] px-3 text-xs text-white/75">
        <Link href="/" className="flex items-center gap-1 transition-colors hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" />
          返回小屋
        </Link>
        <span className="text-white/25">|</span>
        <span className="font-medium text-white">方寸之间：城市营造师</span>
        <span className="hidden text-white/45 sm:inline">CITY MAKER</span>
        <a
          href={gameUrl}
          target="_blank"
          rel="noreferrer"
          className="ml-auto flex items-center gap-1 transition-colors hover:text-white"
        >
          新窗口打开
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      <iframe
        src={gameUrl}
        title="方寸之间：城市营造师"
        className="h-full w-full flex-1 border-0"
        allow="fullscreen; autoplay"
      />
    </div>
  );
}
