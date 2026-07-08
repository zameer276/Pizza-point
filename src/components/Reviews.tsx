import { motion } from "motion/react";
import { Star, Quote, Heart, MessageSquare } from "lucide-react";
import { Review } from "../types";

export default function Reviews() {
  const reviews: Review[] = [
    {
      id: "rev-1",
      name: "Abhishek Sharma",
      rating: 5,
      comment: "I've tried almost every pizza spot in Jammu, but Pizza Point's Double Cheese Burst is unmatched! The liquid cheese core is incredibly rich and seasoned perfectly. Prompt WhatsApp order response as well!",
      date: "2 days ago",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
      role: "Local Food Enthusiast"
    },
    {
      id: "rev-2",
      name: "Meenakshi Choudhary",
      rating: 5,
      comment: "We ordered the Butter Chicken Pizza and garlic bread for a house party. Everyone loved it! Arrived hot, clean packaging, and extremely tasty. Their mocktails are also superb.",
      date: "1 week ago",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
      role: "Jammu Food Blogger"
    },
    {
      id: "rev-3",
      name: "Rahul Verma",
      rating: 5,
      comment: "Amazing customer service and quick home delivery. The crispy paneer burger was super thick and crispy. Best pocket-friendly Rates with premium taste in Guru Nanak Nagar!",
      date: "3 weeks ago",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
      role: "Regular Customer"
    }
  ];

  const handleShareFeedback = () => {
    const text = encodeURIComponent(
      "Hi Pizza Point! I would like to share my feedback regarding your delicious food:\n\n" +
      "⭐ Food Rating (1-5): \n" +
      "📝 My Review: "
    );
    window.open(`https://wa.me/917006802515?text=${text}`, "_blank");
  };

  return (
    <section id="reviews" className="py-24 bg-black border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-red-500 font-mono flex items-center justify-center">
            <Heart size={14} className="mr-1.5 fill-current text-red-500 animate-pulse" /> Verified Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display text-white mt-2 leading-tight">
            Loved By Thousands
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-orange-500 rounded-full mt-4 mx-auto" />
          <p className="text-zinc-400 mt-4 text-sm sm:text-base font-light">
            Don't just take our word for it! Here's what our foodies in Jammu have to say about our pizzas, services, and rates.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((rev, index) => (
            <motion.div
              key={rev.id}
              id={`review-card-${rev.id}`}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel p-8 rounded-3xl border border-zinc-800/60 relative flex flex-col justify-between hover:border-red-500/25 transition-colors"
            >
              {/* Quote Mark background */}
              <div className="absolute top-6 right-8 text-zinc-900 pointer-events-none">
                <Quote size={52} className="stroke-[1.5]" />
              </div>

              <div>
                {/* Rating Stars */}
                <div className="flex items-center space-x-1 mb-5">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-zinc-300 text-sm leading-relaxed font-sans font-light italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* Reviewer Meta Details */}
              <div className="mt-8 pt-6 border-t border-zinc-900 flex items-center">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-12 h-12 rounded-full object-cover mr-4 border border-zinc-800"
                />
                <div>
                  <h4 className="text-sm font-bold text-white font-display uppercase tracking-wide">
                    {rev.name}
                  </h4>
                  <p className="text-xs text-zinc-500 font-mono mt-0.5">
                    {rev.role}
                  </p>
                  <span className="text-[10px] text-zinc-600 block mt-0.5 font-mono">
                    {rev.date}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to action: Share Review */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 p-8 bg-gradient-to-br from-red-950/10 via-zinc-900/30 to-orange-950/10 border border-zinc-900 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto"
        >
          <div className="text-center md:text-left">
            <h3 className="text-lg font-bold text-white font-display">Had a Delicious Meal with Us?</h3>
            <p className="text-zinc-500 text-xs sm:text-sm mt-1 font-light">
              We value your experience! Share your ratings or sweet reviews to help us serve you even better.
            </p>
          </div>
          <button
            id="share-feedback-btn"
            onClick={handleShareFeedback}
            className="flex items-center space-x-2 bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl shadow-md shadow-red-600/10 hover:scale-103 transition-all"
          >
            <MessageSquare size={14} />
            <span>Send Feedback via WhatsApp</span>
          </button>
        </motion.div>

      </div>
    </section>
  );
}
