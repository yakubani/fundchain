import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";

// Sample campaigns

const Campaign = () => {
  const { id } = useParams();
  // const initialCampaign = campaigns.find(c => c.id === parseInt(id));

  const [campaign, setCampaign] = useState();
  const [contribution, setContribution] = useState("");
  const [contributorName, setContributorName] = useState("");

  if (!campaign) {
    let selectedCampaign = JSON.parse(localStorage.getItem("selectedCampaign"));
    setCampaign(selectedCampaign);
  }
  if (!campaign) return <p className="text-white text-center mt-20">Campaign not found.</p>;

  const progress = (campaign.raised / campaign.goal) * 100;

  const handleContribute = () => {
    if (!contribution || isNaN(contribution) || contribution <= 0 || contributorName.trim() === "") {
      alert("Please enter a valid amount and your name!");
      return;
    }

    // Update raised amount and backers
    setCampaign(prev => ({
      ...prev,
      raised: parseFloat(prev.raised) + parseFloat(contribution),
      backers: [...prev.backers, contributorName]
    }));

    // Reset inputs
    setContribution("");
    setContributorName("");
  };

  return (
    <div className="min-h-screen bg-black text-white py-20 px-4">
      <div className="max-w-4xl mx-auto space-y-10">

        {/* Campaign Title & Description */}
        <div>
          <h1 className="text-4xl font-bold mb-2">{campaign.title}</h1>
          <p className="text-gray-400 text-sm mb-4">{campaign.category}</p>
          <p className="text-gray-300">{campaign.description}</p>
        </div>

        {/* Funding Progress */}
        <div className="space-y-2">
          <div className="w-full bg-gray-800 h-4 rounded">
            <div className="bg-blue-600 h-4 rounded" style={{ width: `${progress}%` }}></div>
          </div>
          <div className="flex justify-between text-sm">
            <span>{campaign.raised.toFixed(2)} ETH Raised</span>
            <span>{campaign.goal} ETH Goal</span>
          </div>
        </div>

        {/* Contribution UI */}
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold mb-2">Back this Campaign</h2>
          <div className="flex flex-col md:flex-row gap-2">
            <input
              type="text"
              placeholder="Your Name"
              value={contributorName}
              onChange={(e) => setContributorName(e.target.value)}
              className="flex-1 p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none"
            />
            <input
              type="number"
              min="0.01"
              step="0.01"
              placeholder="Amount in ETH"
              value={contribution}
              onChange={(e) => setContribution(e.target.value)}
              className="flex-1 p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={handleContribute}
              className="bg-blue-600 hover:bg-blue-700 py-3 px-6 rounded-lg font-semibold transition"
            >
              Contribute
            </motion.button>
          </div>
        </div>

        {/* Milestones */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Milestones</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            {campaign.milestones.map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ul>
        </div>

        {/* Backers */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Backers ({campaign.backers.length})</h2>
          <ul className="space-y-2 text-gray-300">
            {campaign.backers.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
};

export default Campaign;