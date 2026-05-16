import Image from "next/image";
import Link from "next/link";

import {
  ArrowLeft,
  Eye,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Clock3,
  Sparkles,
} from "lucide-react";

import { getSingleBlog } from "@/lib/api";

export default async function BlogDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const blog = await getSingleBlog(id);

  return (
    <main className="relative overflow-hidden">
      
      {/* BACKGROUND EFFECT */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />

      {/* HERO IMAGE */}
      <section className="relative h-[75vh] overflow-hidden">
        <Image
          src={`https://picsum.photos/seed/${blog.id}/1600/900`}
          alt={blog.title}
          fill
          priority
          className="object-cover"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />

        {/* CONTENT */}
        <div className="relative z-10 h-full flex items-end">
          <div className="max-w-6xl mx-auto px-6 pb-20 w-full">
            
            {/* BACK BUTTON */}
            <Link
              href="/"
              className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/10 px-5 py-3 rounded-2xl hover:bg-white/20 transition mb-10"
            >
              <ArrowLeft size={18} />
              Back to Articles
            </Link>

            {/* TAGS */}
            <div className="flex flex-wrap gap-3 mb-8">
              {blog.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="bg-blue-600/90 backdrop-blur-xl px-5 py-2 rounded-full text-sm font-semibold"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* TITLE */}
            <h1 className="text-5xl md:text-7xl font-black leading-tight max-w-5xl">
              {blog.title}
            </h1>

            {/* META */}
            <div className="flex flex-wrap items-center gap-8 mt-10 text-zinc-300">
              
              <div className="flex items-center gap-3">
                <Eye size={20} />
                <span>{blog.views} Views</span>
              </div>

              <div className="flex items-center gap-3">
                <Heart size={20} />
                <span>{blog.reactions.likes} Likes</span>
              </div>

              <div className="flex items-center gap-3">
                <MessageCircle size={20} />
                <span>24 Comments</span>
              </div>

              <div className="flex items-center gap-3">
                <Clock3 size={20} />
                <span>6 min read</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ARTICLE SECTION */}
      <section className="relative max-w-7xl mx-auto px-6 py-20">
        
        <div className="grid lg:grid-cols-[1fr_320px] gap-16">
          
          {/* ARTICLE CONTENT */}
          <article>
            
            {/* AUTHOR CARD */}
            <div className="glass rounded-[30px] p-8 mb-14 border border-zinc-800">
              <div className="flex items-center justify-between flex-wrap gap-6">
                
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-2xl font-black">
                    A
                  </div>

                  <div>
                    <h3 className="text-xl font-bold">
                      Alex Johnson
                    </h3>

                    <p className="text-zinc-400">
                      Senior Frontend Developer
                    </p>
                  </div>
                </div>

                {/* ACTIONS */}
                <div className="flex items-center gap-4">
                  
                  <button className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 hover:bg-blue-600 transition flex items-center justify-center">
                    <Heart size={18} />
                  </button>

                  <button className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 hover:bg-purple-600 transition flex items-center justify-center">
                    <Bookmark size={18} />
                  </button>

                  <button className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 hover:bg-green-600 transition flex items-center justify-center">
                    <Share2 size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* CONTENT */}
            <div className="space-y-10 text-zinc-300 text-xl leading-10">
              
              <p className="text-2xl leading-[50px] text-zinc-200">
                {blog.body}
              </p>

              <div className="border-l-4 border-blue-500 pl-8 py-2">
                <p className="text-3xl font-bold leading-[55px] text-white">
                  “Modern frontend development is not
                  just about building websites — it's
                  about creating fast, scalable and
                  immersive experiences.”
                </p>
              </div>

              <p>
                Next.js App Router introduces a modern
                architecture that improves scalability,
                layouts, loading states and server-side
                rendering capabilities for production
                applications.
              </p>

              <p>
                TypeScript helps developers write safer,
                maintainable and enterprise-level code.
                It improves productivity and reduces
                runtime bugs in large applications.
              </p>

              <div className="relative h-[450px] rounded-[35px] overflow-hidden my-14">
                <Image
                  src={`https://picsum.photos/seed/${blog.id + 10}/1200/700`}
                  alt="article"
                  fill
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

                <div className="absolute bottom-10 left-10">
                  <span className="bg-white/10 backdrop-blur-xl px-5 py-2 rounded-full text-sm">
                    Featured Insight
                  </span>

                  <h2 className="text-4xl font-black mt-5 max-w-xl">
                    The Future Of Interactive Web
                    Applications
                  </h2>
                </div>
              </div>

              <p>
                Performance optimization, responsive
                design, accessibility and interactive UI
                are some of the most important aspects
                of modern frontend engineering in 2026.
              </p>

              <p>
                Developers are now focusing more on user
                experience, smooth animations, modern
                design systems and scalable application
                architecture.
              </p>
            </div>
          </article>

          {/* SIDEBAR */}
          <aside className="space-y-8">
            
            {/* TRENDING */}
            <div className="glass rounded-[30px] p-8 border border-zinc-800 sticky top-28">
              
              <div className="flex items-center gap-3 mb-8">
                <Sparkles className="text-blue-400" />

                <h3 className="text-2xl font-black">
                  Trending Topics
                </h3>
              </div>

              <div className="space-y-4">
                {[
                  "Next.js App Router",
                  "AI Development",
                  "Modern UI Design",
                  "TypeScript Tips",
                  "React Performance",
                ].map((item) => (
                  <button
                    key={item}
                    className="w-full text-left px-5 py-4 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-blue-500 hover:bg-blue-600/10 transition"
                  >
                    {item}
                  </button>
                ))}
              </div>

              {/* NEWSLETTER */}
              <div className="mt-10 rounded-[30px] bg-gradient-to-br from-blue-600 to-purple-600 p-8">
                <h3 className="text-3xl font-black leading-tight">
                  Weekly Tech Updates
                </h3>

                <p className="text-white/80 mt-4 leading-8">
                  Get premium articles directly in your
                  inbox every week.
                </p>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full mt-6 bg-white/10 border border-white/20 px-5 py-4 rounded-2xl outline-none placeholder:text-white/60"
                />

                <button className="w-full mt-5 bg-black text-white py-4 rounded-2xl font-bold hover:scale-105 transition">
                  Subscribe
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}