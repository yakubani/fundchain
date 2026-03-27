import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./pages/Navbar";
import Dashboard from "./pages/Dashboard";
import Footer from "./pages/Footer";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import CampaignCard from "./pages/CampaignCard";
import Create from "./pages/Create";

function App() {
  const [walletAddress, setWalletAddress] = useState("");

  // Connect wallet
  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("Please install MetaMask");
      return;
    }

    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts"
      });
      setWalletAddress(accounts[0]);
    } catch (err) {
      console.error("Wallet connection failed:", err);
    }
  };

  // Disconnect wallet
  const disconnectWallet = () => {
    setWalletAddress("");
  };

  // Auto-connect if already connected
  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.request({ method: "eth_accounts" }).then(accounts => {
        if (accounts.length > 0) setWalletAddress(accounts[0]);
      });
    }
  }, []);

  return (
    <Router>
      {/* Pass wallet state and handlers to Navbar */}
      <Navbar
        walletAddress={walletAddress}
        connectWallet={connectWallet}
        disconnectWallet={disconnectWallet}
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/campaign" element={<CampaignCard />} />
        {/* <Route path="/campaign/:id" element={<CampaignCard />} /> */}
        <Route path="/create" element={<Create />} />
        <Route path="/dashboard" element={<Dashboard walletAddress={walletAddress} />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;