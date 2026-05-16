import Image from "next/image";

import {
  ArrowRight,
  TrendingUp,
  Sparkles,
  BookOpen,
  Star,
  Eye,
} from "lucide-react";

import Hero from "@/components/Hero";
import BlogCard from "@/components/BlogCard";

import { getBlogs } from "@/lib/api";
import { Blog } from "@/types/blog";

export default async function HomePage() {
  const data = await getBlogs();

  const featuredPost = data.posts[0];

  return (
    <main className="bg-black text-white overflow-hidden">
      
      {/* HERO */}
      <Hero />

      {/* FEATURED ARTICLE */}
      <section className="max-w-7xl mx-auto px-6 py-28">
        
        {/* TOP */}
        <div className="flex items-center justify-between mb-14">
          
          <div>
            <span className="inline-flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-5 py-2 rounded-full text-sm text-zinc-300">
              <Sparkles size={16} />
              Featured Article
            </span>

            <h2 className="text-5xl md:text-6xl font-black mt-8 leading-tight">
              Editor's Pick This Week
            </h2>
          </div>

          <button className="hidden md:flex items-center gap-3 bg-white text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition">
            View All

            <ArrowRight size={20} />
          </button>
        </div>

        {/* FEATURE CARD */}
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          
          {/* IMAGE */}
          <div className="relative h-[500px] rounded-[40px] overflow-hidden border border-zinc-800">
            
            <Image
              src={`https://picsum.photos/seed/featured/1200/900`}
              alt={featuredPost.title}
              fill
              priority
              className="object-cover hover:scale-105 transition duration-700"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

            <div className="absolute bottom-8 left-8">
              <span className="bg-blue-600 text-sm px-5 py-2 rounded-full">
                Technology
              </span>
            </div>
          </div>

          {/* CONTENT */}
          <div>
            
            <div className="flex items-center gap-6 text-zinc-400 mb-8">
              
              <div className="flex items-center gap-2">
                <Eye size={18} />
                <span>12.5K Views</span>
              </div>

              <div className="flex items-center gap-2">
                <Star size={18} />
                <span>Featured</span>
              </div>
            </div>

            <h1 className="text-5xl font-black leading-tight">
              {featuredPost.title}
            </h1>

            <p className="text-zinc-400 text-lg leading-9 mt-8">
              {featuredPost.body}
            </p>

            <div className="flex items-center gap-5 mt-10">
              
              <button className="group flex items-center gap-3 bg-white text-black px-8 py-5 rounded-2xl font-bold hover:scale-105 transition">
                Read Full Article

                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition"
                />
              </button>

              <button className="px-8 py-5 rounded-2xl border border-zinc-800 bg-zinc-900 hover:border-zinc-700 transition">
                Save Article
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="max-w-7xl mx-auto px-6 pb-28">
        
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* CARD */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-[32px] p-10 hover:border-zinc-700 transition">
            
            <div className="w-16 h-16 rounded-3xl bg-blue-500/10 flex items-center justify-center mb-8">
              <TrendingUp
                className="text-blue-400"
                size={30}
              />
            </div>

            <h2 className="text-6xl font-black">
              30K+
            </h2>

            <p className="text-zinc-400 leading-8 mt-5">
              Readers discovering premium technology
              and AI articles every month.
            </p>
          </div>

          {/* CARD */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-[32px] p-10 hover:border-zinc-700 transition">
            
            <div className="w-16 h-16 rounded-3xl bg-purple-500/10 flex items-center justify-center mb-8">
              <BookOpen
                className="text-purple-400"
                size={30}
              />
            </div>

            <h2 className="text-6xl font-black">
              500+
            </h2>

            <p className="text-zinc-400 leading-8 mt-5">
              Articles written about Next.js,
              startups, design systems and AI.
            </p>
          </div>

          {/* CARD */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-[32px] p-10 hover:border-zinc-700 transition">
            
            <div className="w-16 h-16 rounded-3xl bg-green-500/10 flex items-center justify-center mb-8">
              <Sparkles
                className="text-green-400"
                size={30}
              />
            </div>

            <h2 className="text-6xl font-black">
              98%
            </h2>

            <p className="text-zinc-400 leading-8 mt-5">
              Positive user experience and reader
              engagement rate.
            </p>
          </div>
        </div>
      </section>

      {/* TRENDING SECTION */}
      <section className="max-w-7xl mx-auto px-6 pb-28">
        
        {/* HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-5 py-2 rounded-full text-sm text-zinc-300">
              Trending Articles
            </span>

            <h2 className="text-5xl md:text-6xl font-black mt-8 leading-tight">
              Explore Modern Technology Content
            </h2>

            <p className="text-zinc-400 text-lg leading-9 mt-8">
              Read premium articles about frontend
              development, AI, startups and modern
              digital experiences.
            </p>
          </div>

          {/* FILTERS */}
          <div className="flex flex-wrap gap-4">
            {[
              "All",
              "Technology",
              "AI",
              "Programming",
              "Design",
            ].map((item) => (
              <button
                key={item}
                className="h-[50px] px-6 rounded-full border border-zinc-800 bg-zinc-900 hover:bg-white hover:text-black transition"
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* BLOG GRID */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {data.posts
            .slice(1, 10)
            .map((blog: Blog) => (
              <BlogCard
                key={blog.id}
                blog={blog}
              />
            ))}
        </div>
      </section>

      {/* BIG NEWSLETTER */}
      <section className="max-w-7xl mx-auto px-6 pb-32">
        
        <div className="relative rounded-[50px] overflow-hidden border border-zinc-800">
          
          {/* IMAGE */}
          <div className="absolute inset-0">
            <Image
              src="https://picsum.photos/seed/newsletter/1600/900"
              alt="newsletter"
              fill
              className="object-cover"
            />

            <div className="absolute inset-0 bg-black/80" />
          </div>

          {/* CONTENT */}
          <div className="relative z-10 py-28 px-8 md:px-20 text-center max-w-4xl mx-auto">
            
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/10 px-5 py-2 rounded-full text-sm">
              Weekly Newsletter
            </span>

            <h2 className="text-5xl md:text-7xl font-black leading-tight mt-10">
              Stay Updated With Modern Technology
            </h2>

            <p className="text-zinc-300 text-xl leading-10 mt-10">
              Join thousands of developers receiving
              premium articles about AI, startups and
              frontend engineering every week.
            </p>

            {/* FORM */}
            <div className="mt-12 flex flex-col md:flex-row gap-5 max-w-2xl mx-auto">
              
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 h-[65px] bg-white/10 border border-white/10 backdrop-blur-xl px-6 rounded-2xl outline-none placeholder:text-zinc-400"
              />

              <button className="h-[65px] px-10 rounded-2xl bg-white text-black font-black hover:scale-105 transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
