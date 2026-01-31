
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] relative overflow-hidden bg-black text-white">
      {/* Background with overlay */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center opacity-60"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1600&q=80)' }}
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/50 to-transparent" />

      {/* Hero Content */}
      <div className="relative z-20 text-center space-y-8 px-4 max-w-4xl mx-auto animate-in slide-in-from-bottom-8 fade-in duration-1000">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight">
          瞬間を、<br />
          所有する。
        </h1>
        <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto leading-relaxed">
          PhotoMarketは、厳選された写真データを購入できるプレミアムなマーケットプレイスです。<br />
          クリエイティブなプロジェクトに、唯一無二の彩りを。
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
          <Link href="/gallery">
            <Button size="lg" className="rounded-full px-8 text-lg h-14 bg-white text-black hover:bg-zinc-200 border-none shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]">
              ギャラリーを見る
            </Button>
          </Link>
          <Link href="/about">
            <Button variant="outline" size="lg" className="rounded-full px-8 text-lg h-14 border-white/30 text-white bg-black/30 backdrop-blur-sm hover:bg-white/10 hover:text-white">
              詳しく知る
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
