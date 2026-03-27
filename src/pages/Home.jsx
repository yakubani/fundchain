import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const categories = [
  "Technology",
  "Education",
  "Health",
  "Environment",
  "Art",
  "Community",
];

const Home = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      
      
      <section className="relative pt-20 pb-20 overflow-hidden">
        <div className="absolute inset-0  from-blue-600/10 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse" />

        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto"
          >
            
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-500 text-xs font-medium mb-6">
              <span className="h-3 w-3 bg-blue-500 rounded-full animate-pulse" />
              Powered by Ethereum Smart Contracts
            </div>

            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Support <span className="text-blue-600">Innovative Ideas</span> On-Chain
            </h1>

            
            <p className="text-lg text-gray-400 mb-10">
              Join thousands of backers funding meaningful projects with
              transparent, milestone-based releases on Ethereum.
            </p>

            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/create"
                className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-8 rounded-xl font-medium flex items-center justify-center transition-all hover:border-blue-600 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/20"
              >
                Create Campaign
                <span className="ml-2">→</span>
              </Link>

              <Link
                to="/explore"
                className="border border-gray-700 hover:bg-gray-800 text-white py-3 px-8 rounded-xl font-medium transition-all hover:border-blue-600 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/20"
              >
                Explore Campaigns
              </Link>
            </div>
          </motion.div>
        </div>
      </section>


      <div className=" bg-gray-900/30 text-white py-8 px-6">
        <div className="max-w-4xl mx-auto text-center">
          
          <h1 className="text-4xl font-bold mb-6">
            About Our Platform
           </h1>

          <p className="text-gray-400 mb-10">
            Our platform is a decentralized crowdfunding system built on
            Ethereum. It allows creators to raise funds for innovative
            projects while ensuring transparency through smart contracts.
          </p>

          <div className="grid md:grid-cols-3 gap-6">

           <div className="bg-gray-900 p-6 rounded-xl border border-gray-700 transition-all duration-300 hover:border-blue-600 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/20 ">

              <h3 className="text-xl font-semibold mb-2">Transparency</h3>
              <p className="text-gray-400 text-sm">
                Every transaction is recorded on the blockchain, ensuring
                complete transparency for backers.
              </p>
            </div>

          <div className="bg-gray-900 p-6 rounded-xl border border-gray-700 transition-all duration-300 hover:border-blue-600 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/20">

              <h3 className="text-xl font-semibold mb-2">Security</h3>
              <p className="text-gray-400 text-sm">
                Smart contracts manage the funds and release them only when
                campaign milestones are achieved.
              </p>
            </div>

            <div className="bg-gray-900 p-6 rounded-xl border border-gray-700 transition-all duration-300 hover:border-blue-600 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/20">

              <h3 className="text-xl font-semibold mb-2">Innovation</h3>
              <p className="text-gray-400 text-sm">
                We empower creators to bring innovative ideas to life with
                the support of a global community.
              </p>
              </div>
        </div>

      </div>
    </div>

      
      <section className="py-5 bg-blue-600/10 ">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-2">Browse by Category</h2>
          <p className="text-sm text-gray-400 mb-10">
            Find campaigns that match your interests
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-800/50 border border-gray-700 p-6 rounded-xl cursor-pointer hover:border-blue-600 transition-colors"
              >
                <Link
                  to={`/explore?category=${cat}`}
                  className="font-semibold text-sm"
                >
                  {cat}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;



