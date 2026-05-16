"use client";

import Image from "next/image";

import {
  ArrowRight,
  Sparkles,
  Play,
  TrendingUp,
  Users,
  BookOpen,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      
      {/* BACKGROUND IMAGE */}
      <Image
        src="https://picsum.photos/1920/1080"
        alt="hero"
        fill
        priority
        className="object-cover scale-105"
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/75" />

      {/* GRADIENT */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />

      {/* GLOW EFFECTS */}
      <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-blue-500/20 blur-[140px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/20 blur-[140px] rounded-full" />

      {/* GRID EFFECT */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:80px_80px]" />

      {/* CONTENT */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">
          
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            
            {/* LEFT CONTENT */}
            <div className="max-w-3xl">
              
              {/* TOP BADGE */}
              <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/10 px-5 py-3 rounded-full">
                
                <Sparkles
                  className="text-blue-400"
                  size={18}
                />

                <span className="text-sm font-medium">
                  Modern Blog Platform
                </span>
              </div>

              {/* HEADING */}
              <h1 className="text-5xl md:text-7xl font-black leading-tight mt-10">
                Discover The Future Of
                <span className="block bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  Technology & AI
                </span>
              </h1>

              {/* DESCRIPTION */}
              <p className="text-zinc-300 text-lg md:text-xl leading-9 mt-8 max-w-2xl">
                Read professional articles about
                Next.js, TypeScript, AI, startups,
                modern UI design and the future of
                frontend development.
              </p>

              {/* BUTTONS */}
              <div className="flex flex-wrap gap-5 mt-12">
                
                {/* PRIMARY */}
                <button className="group flex items-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-5 rounded-2xl text-lg font-bold hover:scale-105 transition duration-300 shadow-2xl shadow-blue-500/20">
                  Explore Articles

                  <ArrowRight
                    size={22}
                    className="group-hover:translate-x-2 transition"
                  />
                </button>

                {/* SECONDARY */}
                <button className="group flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/10 px-8 py-5 rounded-2xl text-lg font-semibold hover:bg-white/20 transition duration-300">
                  
                  <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center">
                    <Play size={18} fill="black" />
                  </div>

                  Watch Demo
                </button>
              </div>

              {/* STATS */}
              <div className="grid grid-cols-3 gap-6 mt-16">
                
                {/* STAT 1 */}
                <div className="glass rounded-3xl p-6 border border-white/5 hover:border-blue-500/30 transition">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600/20 flex items-center justify-center mb-4">
                    <BookOpen
                      className="text-blue-400"
                      size={22}
                    />
                  </div>

                  <h3 className="text-3xl font-black">
                    500+
                  </h3>

                  <p className="text-zinc-400 text-sm mt-2">
                    Articles Published
                  </p>
                </div>

                {/* STAT 2 */}
                <div className="glass rounded-3xl p-6 border border-white/5 hover:border-purple-500/30 transition">
                  <div className="w-12 h-12 rounded-2xl bg-purple-600/20 flex items-center justify-center mb-4">
                    <Users
                      className="text-purple-400"
                      size={22}
                    />
                  </div>

                  <h3 className="text-3xl font-black">
                    30K+
                  </h3>

                  <p className="text-zinc-400 text-sm mt-2">
                    Monthly Readers
                  </p>
                </div>

                {/* STAT 3 */}
                <div className="glass rounded-3xl p-6 border border-white/5 hover:border-green-500/30 transition">
                  <div className="w-12 h-12 rounded-2xl bg-green-600/20 flex items-center justify-center mb-4">
                    <TrendingUp
                      className="text-green-400"
                      size={22}
                    />
                  </div>

                  <h3 className="text-3xl font-black">
                    98%
                  </h3>

                  <p className="text-zinc-400 text-sm mt-2">
                    Positive Feedback
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE CARD */}
            <div className="hidden lg:flex justify-end">
              
              <div className="relative w-full max-w-md">
                
                {/* MAIN CARD */}
                <div className="glass rounded-[40px] border border-white/10 p-8 backdrop-blur-2xl shadow-2xl">
                  
                  {/* IMAGE */}
                  <div className="relative h-[260px] rounded-[30px] overflow-hidden mb-8">
                    <Image
                      src="https://picsum.photos/800/500"
                      alt="featured"
                      fill
                      className="object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

                    <div className="absolute bottom-6 left-6">
                      <span className="bg-blue-600 px-4 py-2 rounded-full text-xs font-semibold">
                        Featured Article
                      </span>
                    </div>
                  </div>

                  {/* CONTENT */}
                  <h2 className="text-3xl font-black leading-tight">
                    Why Next.js Is Dominating Modern Web Development
                  </h2>

                  <p className="text-zinc-400 leading-8 mt-5">
                    Explore how App Router, Server
                    Components and TypeScript are
                    transforming frontend engineering.
                  </p>

                  {/* AUTHOR */}
                  <div className="flex items-center justify-between mt-8 pt-8 border-t border-white/10">
                    
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-xl font-black">
                        A
                      </div>

                      <div>
                        <h4 className="font-bold">
                          Alex Johnson
                        </h4>

                        <p className="text-zinc-500 text-sm">
                          Senior Developer
                        </p>
                      </div>
                    </div>

                    <button className="w-14 h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 transition flex items-center justify-center">
                      <ArrowRight size={22} />
                    </button>
                  </div>
                </div>

                {/* FLOATING CARD */}
                <div className="absolute -bottom-10 -left-10 glass rounded-3xl border border-white/10 p-6 hidden xl:block">
                  
                  <p className="text-zinc-400 text-sm">
                    Active Readers
                  </p>

                  <h3 className="text-4xl font-black mt-2">
                    12,500+
                  </h3>

                  <div className="flex -space-x-3 mt-5">
                    {[1, 2, 3, 4].map((item) => (
                      <div
                        key={item}
                        className="w-12 h-12 rounded-full border-2 border-black bg-gradient-to-r from-blue-600 to-purple-600"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SCROLL INDICATOR */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3">
            
            <span className="text-zinc-500 text-sm">
              Scroll Down
            </span>

            <div className="w-7 h-12 rounded-full border border-white/20 flex justify-center p-2">
              <div className="w-2 h-2 rounded-full bg-white animate-bounce" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}