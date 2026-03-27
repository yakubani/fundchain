import React, { useState, useEffect } from "react";


const transactions = [
  { id: 1, campaign: "AI Learning Platform", amount: "0.5 ETH", date: "2026-03-20", status: "Success" },
  { id: 2, campaign: "Smart Home Devices", amount: "1.2 ETH", date: "2026-03-21", status: "Success" },
  { id: 3, campaign: "Robotics Starter Kit", amount: "0.3 ETH", date: "2026-03-22", status: "Pending" },
  { id: 4, campaign: "VR Development Lab", amount: "2 ETH", date: "2026-03-23", status: "Success" }
];

const Dashboard = () => {
  const [walletAddress, setWalletAddress] = useState("");
  const [balance, setBalance] = useState("0");


  // Auto connect wallet
  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.request({ method: "eth_accounts" }).then(accounts => {
        if (accounts.length > 0) {
          setWalletAddress(accounts[0]);
          window.ethereum.request({
            method: "eth_getBalance",
            params: [accounts[0], "latest"]
          }).then(walletBalance => {
            const ethBalance = parseInt(walletBalance, 16) / 10 ** 18;
            setBalance(ethBalance.toFixed(4));
          });
        }
      });
    }
  }, []);

  // Withdraw placeholder
  const handleWithdraw = () => {
    if (!walletAddress) {
      alert("Connect your wallet via the Navbar first!");
      return;
    }
    alert("Withdraw initiated! Smart contract logic will be added later.");
  };

  // Remove a notification
  const removeNotification = (id) => {
    setNotifications((prev) => prev.filter(n => n.id !== id));
  };

  return (
    <div className="bg-black text-white min-h-screen px-6 py-10">

      {/* Page Title */}
      <h1 className="text-4xl font-bold mb-6">Dashboard</h1>

      {/* Wallet Card */}
      <div className="bg-gray-900 rounded-xl p-6 mb-10 flex justify-between items-center">
        <div>
          {walletAddress ? (
            <p className="text-lg font-mono">
              {walletAddress.slice(0,6)}...{walletAddress.slice(-4)}
            </p>
          ) : (
            <p className="text-red-400">Not Connected</p>
          )}
          <p className="text-gray-400 mt-2">Balance: {balance} ETH</p>
        </div>
        <button
          onClick={handleWithdraw}
          className="bg-blue-600 px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Withdraw Funds
        </button>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="bg-gray-900 p-6 rounded-xl">
          <p className="text-gray-400 text-sm">Total Campaigns</p>
          <h2 className="text-3xl font-bold mt-2">12</h2>
        </div>
        <div className="bg-gray-900 p-6 rounded-xl">
          <p className="text-gray-400 text-sm">Funds Raised</p>
          <h2 className="text-3xl font-bold mt-2">24.5 ETH</h2>
        </div>
        <div className="bg-gray-900 p-6 rounded-xl">
          <p className="text-gray-400 text-sm">Campaigns Backed</p>
          <h2 className="text-3xl font-bold mt-2">5</h2>
        </div>
      </div>

      {/* Campaign Section */}
      <h2 className="text-2xl font-bold mb-6">Your Campaigns</h2>
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="bg-gray-900 p-6 rounded-xl hover:scale-105 transition">
          <h3 className="text-xl font-semibold">AI Learning Platform</h3>
          <p className="text-gray-400 text-sm">Technology</p>
          <div className="mt-4">
            <div className="flex justify-between text-sm mb-1">
              <span>2.5 ETH</span>
              <span>5 ETH</span>
            </div>
            <div className="w-full bg-gray-800 h-2 rounded">
              <div className="bg-blue-600 h-2 rounded w-1/2"></div>
            </div>
          </div>
          <button
            onClick={handleWithdraw}
            className="mt-5 w-full bg-blue-600 py-2 rounded-lg hover:bg-blue-700"
          >
            Withdraw Funds
          </button>
        </div>
      </div>

      {/* Transaction History */}
      <div className="bg-gray-900 p-6 rounded-xl">
        <h2 className="text-2xl font-bold mb-6">Transaction History</h2>
        <table className="w-full text-left">
          <thead className="text-gray-400 border-b border-gray-700">
            <tr>
              <th className="py-3">Campaign</th>
              <th className="py-3">Amount</th>
              <th className="py-3">Date</th>
              <th className="py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(tx => (
              <tr key={tx.id} className="border-b border-gray-800">
                <td className="py-4">{tx.campaign}</td>
                <td className="py-4 text-blue-400">{tx.amount}</td>
                <td className="py-4">{tx.date}</td>
                <td className="py-4">
                  <span
                    className={`px-3 py-1 rounded text-sm ${
                      tx.status === "Success" ? "bg-green-600" : "bg-yellow-600"
                    }`}
                  >
                    {tx.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Dashboard;