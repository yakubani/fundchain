import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { campaigns} from "../data/campaigns";

const categories = [
  { name: "Technology", icon: "💻" },
  { name: "Education", icon: "📚" },
  { name: "Health", icon: "❤️" },
  { name: "Environment", icon: "🌍" },
  { name: "Art", icon: "🎨" },
  { name: "Community", icon: "🤝" },
];


const Explore = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const categoryRefs = useRef({});
  const navigate = useNavigate();   // ✅ Correct place

  const scrollToCategory = (name) => {
    categoryRefs.current[name]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const goToCampaign = (cid) => {
    let selectedCampaign = campaigns.find((i) => i.id == cid);
    console.log(selectedCampaign);
    localStorage.setItem("selectedCampaign", JSON.stringify(selectedCampaign));
    // navigate(`/campaign/${c.id}`)
    navigate('/campaign')
  }

  return (
    <div className="min-h-screen bg-black text-white py-8 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3">Explore</h1>
          <p className="text-gray-400">Browse categories or search campaigns</p>
        </div>

        {/* Category Cards */}
        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6 mb-10">
          {categories.map(cat => (
            <motion.div
              key={cat.name}
              whileHover={{ scale: 1.03 }}
              onClick={() => scrollToCategory(cat.name)}
              className="bg-gray-900 border border-gray-700 p-3 rounded-xl flex flex-col items-center text-center cursor-pointer"
            >
              <div className="text-4xl mb-2">{cat.icon}</div>
              <h2 className="font-semibold">{cat.name}</h2>
            </motion.div>
          ))}
        </div>

        {/* Search */}
        <div className="flex justify-center mb-10">
          <input
            type="text"
            placeholder="Search campaigns..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-1/2 p-3 rounded-lg bg-gray-800 border border-gray-700"
          />
        </div>

        {/* Campaign Sections */}
        {categories.map(cat => {
          const categoryCampaigns = campaigns
            .filter(c => c.category === cat.name)
            .filter(c => c.title.toLowerCase().includes(searchTerm.toLowerCase()));

          if (categoryCampaigns.length === 0) return null;

          return (
            <div
              key={cat.name}
              ref={el => (categoryRefs.current[cat.name] = el)}
              className="mb-12"
            >
              <h2 className="text-2xl font-bold mb-6">
                {cat.icon} {cat.name}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-4">
                {categoryCampaigns.map(c => {
                  const progress = (c.raised / c.goal) * 100;

                  return (
                    <motion.div
                      key={c.id}
                      whileHover={{ scale: 1.02 }}
                      className="bg-gray-900 border border-gray-700 p-6 rounded-xl"
                    >
                      <h3 className="text-xl font-semibold mb-2">{c.title}</h3>

                      <p className="text-gray-400 text-sm mb-4">{c.category}</p>

                      <div className="w-full bg-gray-800 h-2 rounded mb-2">
                        <div
                          className="bg-blue-600 h-2 rounded"
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>

                      <div className="flex justify-between text-sm mb-4">
                        <span>{c.raised} ETH</span>
                        <span>{c.goal} ETH Goal</span>
                      </div>

                      <button
                        onClick={() => {goToCampaign(c.id)} }
                        className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-lg"
                      >
                        View Campaign
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Explore;