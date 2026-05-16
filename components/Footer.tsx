import Link from "next/link";

import {
  Sparkles,
  Star,
  Globe,
  Bell,
  GitBranch,
  ArrowRight,
} from "lucide-react";

export default function Footer() {
  const footerLinks = [
    {
      title: "Platform",
      links: [
        "Home",
        "Articles",
        "Trending",
        "Technology",
      ],
    },

    {
      title: "Resources",
      links: [
        "Documentation",
        "Tutorials",
        "Guides",
        "Support",
      ],
    },

    {
      title: "Company",
      links: [
        "About",
        "Careers",
        "Contact",
        "Privacy",
      ],
    },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/5 mt-24">
      
      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-950" />

      {/* GLOW */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-blue-500/10 blur-[120px] rounded-full" />

      <div className="relative z-10">
        
        {/* TOP */}
        <div className="max-w-7xl mx-auto px-6 pt-24 pb-16">
          
          <div className="grid lg:grid-cols-[1.5fr_1fr] gap-20">
            
            {/* LEFT */}
            <div>
              
              {/* LOGO */}
              <Link
                href="/"
                className="inline-flex items-center gap-4"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center shadow-2xl shadow-blue-500/20">
                  <Sparkles
                    className="text-white"
                    size={24}
                  />
                </div>

                <div>
                  <h2 className="text-3xl font-black">
                    BlogSpace
                  </h2>

                  <p className="text-zinc-500 text-sm mt-1">
                    Modern Blog Platform
                  </p>
                </div>
              </Link>

              {/* DESCRIPTION */}
              <p className="text-zinc-400 text-lg leading-9 mt-8 max-w-2xl">
                Discover professional articles about
                technology, AI, startups, frontend
                engineering and modern web
                development.
              </p>

              {/* NEWSLETTER */}
              <div className="mt-10 max-w-xl">
                
                <h3 className="text-2xl font-bold mb-5">
                  Subscribe To Newsletter
                </h3>

                <div className="flex flex-col sm:flex-row gap-4">
                  
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 bg-zinc-900/80 border border-zinc-800 px-6 py-5 rounded-2xl outline-none focus:border-blue-500 transition placeholder:text-zinc-500"
                  />

                  <button className="group flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-5 rounded-2xl font-bold hover:scale-105 transition duration-300 shadow-2xl shadow-blue-500/20">
                    Subscribe

                    <ArrowRight
                      size={20}
                      className="group-hover:translate-x-1 transition"
                    />
                  </button>
                </div>
              </div>

              {/* SOCIALS */}
              <div className="flex items-center gap-4 mt-10">
                
                {[
                  {
                    icon: <Star size={20} />,
                  },

                  {
                    icon: <Globe size={20} />,
                  },

                  {
                    icon: <GitBranch size={20} />,
                  },

                  {
                    icon: <Bell size={20} />,
                  },
                ].map((item, index) => (
                  <button
                    key={index}
                    className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-blue-500 hover:bg-blue-600/10 transition flex items-center justify-center"
                  >
                    {item.icon}
                  </button>
                ))}
              </div>
            </div>

            {/* RIGHT */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
              
              {footerLinks.map((section) => (
                <div key={section.title}>
                  
                  <h3 className="text-xl font-bold mb-6">
                    {section.title}
                  </h3>

                  <div className="space-y-4">
                    {section.links.map((link) => (
                      <Link
                        key={link}
                        href="/"
                        className="block text-zinc-400 hover:text-white hover:translate-x-1 transition duration-300"
                      >
                        {link}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-white/5">
          
          <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-5">
            
            <p className="text-zinc-500 text-center md:text-left">
              © 2026 BlogSpace. All rights reserved.
            </p>

            <div className="flex items-center gap-8 text-zinc-500 text-sm">
              
              <Link
                href="/"
                className="hover:text-white transition"
              >
                Privacy Policy
              </Link>

              <Link
                href="/"
                className="hover:text-white transition"
              >
                Terms
              </Link>

              <Link
                href="/"
                className="hover:text-white transition"
              >
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}