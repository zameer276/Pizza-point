import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Youtube, Play, ExternalLink, Star, ThumbsUp, Radio, Flame } from "lucide-react";
import menuData from "../data/menuData.json";

interface FeaturedVideo {
  id: string;
  title: string;
  duration: string;
  views: string;
  youtubeId: string;
  thumbnail: string;
}

export default function WatchVideos() {
  const channelUrl = menuData.restaurantInfo.youtubeChannel;

  const videos: FeaturedVideo[] = [
    {
      id: "vid-1",
      title: "Artisanal Pizza Crafting at Pizza Point J&K",
      duration: "4:32",
      views: "12K Views",
      youtubeId: "8Q_9XjF1bZg", // standard high-quality pizza crafting video
      thumbnail: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "vid-2",
      title: "Secret of the Loaded Double Cheese Burst",
      duration: "3:15",
      views: "8.4K Views",
      youtubeId: "G-7U-mZz_5M", // cheese pull video
      thumbnail: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "vid-3",
      title: "Hygienic Preparation & Speedy Dispatches",
      duration: "2:45",
      views: "6.1K Views",
      youtubeId: "3aGZkS_uL9M", // professional kitchen pizza
      thumbnail: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=400"
    }
  ];

  const [activeVideo, setActiveVideo] = useState<FeaturedVideo>(videos[0]);

  return (
    <section id="videos" className="py-24 bg-black border-t border-zinc-900 relative">
      
      {/* Background Ambience Spotlights */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-red-500 font-mono flex items-center justify-center">
            <Radio size={14} className="mr-1.5 text-red-500 animate-pulse" />
            Watch Us Live
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display text-white mt-2 leading-tight">
            Pizza Point YouTube Channel
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-orange-500 rounded-full mt-4 mx-auto" />
          <p className="text-zinc-400 mt-4 text-sm sm:text-base font-light">
            Go behind the scenes! See how we toss the dough, bake your favorite cheesy pies, and maintain extreme hygiene.
          </p>
        </div>

        {/* Video Player & Playlist Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Video Frame (8 cols on lg) */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <motion.div
              key={activeVideo.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative aspect-video rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-950 shadow-2xl glow-red"
            >
              <iframe
                id="youtube-player"
                title={activeVideo.title}
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=0&rel=0`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </motion.div>

            {/* Video Meta Info */}
            <div className="mt-4 p-4 bg-zinc-950/60 border border-zinc-900 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center text-[10px] bg-red-500/10 text-red-400 border border-red-500/20 px-2.5 py-1 rounded-md font-mono uppercase font-bold mb-2">
                  <Flame size={10} className="mr-1" /> Now Playing
                </span>
                <h3 className="text-lg font-bold text-white font-display">
                  {activeVideo.title}
                </h3>
              </div>
              <div className="flex items-center space-x-3 text-xs text-zinc-500 font-mono shrink-0">
                <span className="flex items-center">
                  <ThumbsUp size={12} className="mr-1 text-orange-500" />
                  {activeVideo.views}
                </span>
                <span>•</span>
                <span>{activeVideo.duration} mins</span>
              </div>
            </div>
          </div>

          {/* Playlist Area (4 cols on lg) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-500 font-mono">
                Featured Playlist
              </h4>
              
              <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                {videos.map((vid) => {
                  const isPlaying = vid.id === activeVideo.id;
                  return (
                    <button
                      key={vid.id}
                      id={`playlist-item-${vid.id}`}
                      onClick={() => setActiveVideo(vid)}
                      className={`w-full flex items-center p-3 rounded-2xl border transition-all text-left focus:outline-none ${
                        isPlaying
                          ? "bg-zinc-900 border-red-500/30 glow-red"
                          : "bg-zinc-950/50 hover:bg-zinc-900/60 border-zinc-900 hover:border-zinc-800"
                      }`}
                    >
                      {/* Video Thumbnail with Icon overlay */}
                      <div className="w-20 h-14 rounded-xl overflow-hidden relative shrink-0 mr-3.5 border border-zinc-800">
                        <img
                          src={vid.thumbnail}
                          alt={vid.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover filter brightness-[0.7]"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                          <Play size={14} className={isPlaying ? "text-red-500 fill-red-500" : "text-white"} />
                        </div>
                      </div>

                      {/* Video Title */}
                      <div className="min-w-0">
                        <h5 className={`text-xs font-bold font-display line-clamp-2 leading-relaxed ${isPlaying ? "text-red-500" : "text-zinc-100"}`}>
                          {vid.title}
                        </h5>
                        <div className="flex items-center space-x-2 text-[10px] text-zinc-500 font-mono mt-1">
                          <span>{vid.duration}</span>
                          <span>•</span>
                          <span>{vid.views}</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Subscribe Call To Action Box */}
            <div className="mt-6 p-5 rounded-3xl bg-gradient-to-br from-red-950/20 via-zinc-900/30 to-orange-950/10 border border-red-500/10 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-red-600/20 mb-3">
                <Youtube size={24} className="fill-white/10" />
              </div>
              <h5 className="text-sm font-bold text-zinc-100 uppercase font-display tracking-wider">
                Support Pizza Point J&K
              </h5>
              <p className="text-zinc-500 text-xs mt-1 max-w-xs font-light">
                Follow our food journey! Subscribe to see hot uploads, menu additions, and client reviews.
              </p>
              <a
                id="youtube-subscribe-btn"
                href={channelUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white text-xs font-black uppercase tracking-wider px-6 py-3 rounded-xl shadow-md shadow-red-600/15 hover:scale-103 transition-all"
              >
                <span>Visit Channel</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
