import React from "react";
import { Link } from "react-router-dom";
import { IoFlashOutline } from "react-icons/io5";
import { FaTwitter, FaGithub, FaDiscord } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black border-t border-gray-800 text-gray-400 ">
      
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-10">

        {/* Logo Section */}
        <div>
          <div className="flex items-center mb-4">
            <div className="bg-blue-600 rounded-xl p-2 text-white text-xl">
              <IoFlashOutline />
            </div>
            <span className="ml-2 text-xl font-bold text-white">
              FundChain
            </span>
          </div>

          <p className="text-sm text-gray-500">
            A decentralized crowdfunding platform powered by blockchain.
            Support innovative ideas and help creators raise funds securely.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-white font-semibold mb-4">Navigation</h3>

          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-blue-500 transition">
                Home
              </Link>
            </li>

            <li>
              <Link to="/explore" className="hover:text-blue-500 transition">
                Explore Campaigns
              </Link>
            </li>

            <li>
              <Link to="/create" className="hover:text-blue-500 transition">
                Start Campaign
              </Link>
            </li>

            <li>
              <Link to="/dashboard" className="hover:text-blue-500 transition">
                Dashboard
              </Link>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-white font-semibold mb-4">Community</h3>

          <div className="flex gap-4 text-xl">

            <a
              href="#"
              className="hover:text-blue-500 transition"
            >
              <FaTwitter />
            </a>

            <a
              href="#"
              className="hover:text-blue-500 transition"
            >
              <FaGithub />
            </a>

            <a
              href="#"
              className="hover:text-blue-500 transition"
            >
              <FaDiscord />
            </a>

          </div>

          <p className="text-sm text-gray-500 mt-4">
            Join our community and stay updated with new campaigns.
          </p>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-800 py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} FundChain. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;