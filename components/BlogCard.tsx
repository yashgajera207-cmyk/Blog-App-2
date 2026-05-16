import Link from "next/link";
import Image from "next/image";
import { Blog } from "@/types/blog";
import {
  Eye,
  ArrowUpRight,
  Heart,
  Clock3,
} from "lucide-react";

export default function BlogCard({
  blog,
}: {
  blog: Blog;
}) {
  return (
    <Link href={`/blog/${blog.id}`}>
      <article className="group relative overflow-hidden rounded-[32px] border border-zinc-800 bg-gradient-to-b from-zinc-900 to-black hover:border-blue-500/60 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-blue-500/10">
        
        {/* IMAGE */}
        <div className="relative w-full h-[280px] overflow-hidden">
          <Image
            src={`https://picsum.photos/seed/${blog.id}/800/500`}
            alt={blog.title}
            fill
            priority={blog.id <= 3}
            className="object-cover group-hover:scale-110 transition duration-700"
          />

          {/* OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

          {/* TOP BADGE */}
          <div className="absolute top-5 left-5 flex items-center gap-2">
            <span className="bg-blue-600/90 backdrop-blur-md px-4 py-2 rounded-full text-xs font-semibold tracking-wide">
              Technology
            </span>

            <span className="bg-black/50 backdrop-blur-md px-4 py-2 rounded-full text-xs text-zinc-300 border border-zinc-700">
              Trending
            </span>
          </div>

          {/* FLOATING BUTTON */}
          <div className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition duration-500">
            <div className="bg-white text-black p-3 rounded-full shadow-xl">
              <ArrowUpRight size={20} />
            </div>
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-7">
          
          {/* TAGS */}
          <div className="flex flex-wrap gap-2 mb-5">
            {blog.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="bg-zinc-800/80 border border-zinc-700 text-zinc-300 px-3 py-1 rounded-full text-xs hover:bg-blue-600 hover:text-white transition"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* TITLE */}
          <h2 className="text-2xl font-black leading-tight line-clamp-2 group-hover:text-blue-400 transition duration-300">
            {blog.title}
          </h2>

          {/* DESCRIPTION */}
          <p className="text-zinc-400 leading-8 mt-4 line-clamp-3">
            {blog.body}
          </p>

          {/* FOOTER */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-zinc-800">
            
            {/* LEFT */}
            <div className="flex items-center gap-5 text-sm text-zinc-500">
              <div className="flex items-center gap-2">
                <Eye size={16} />
                <span>{blog.views}</span>
              </div>

              <div className="flex items-center gap-2">
                <Heart size={16} />
                <span>{blog.reactions.likes}</span>
              </div>

              <div className="flex items-center gap-2">
                <Clock3 size={16} />
                <span>5 min</span>
              </div>
            </div>

            {/* READ MORE */}
            <div className="flex items-center gap-2 text-blue-400 font-semibold group-hover:gap-4 transition-all duration-300">
              Read More
              <ArrowUpRight
                size={18}
                className="group-hover:rotate-45 transition duration-300"
              />
            </div>
          </div>
        </div>

        {/* GLOW EFFECT */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 pointer-events-none">
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-blue-500/10 blur-3xl rounded-full" />
        </div>
      </article>
    </Link>
  );
}