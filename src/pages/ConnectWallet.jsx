import React, { useState, useEffect } from "react";

const ConnectWallet = () => {

  const [walletAddress, setWalletAddress] = useState("");

  // shorten wallet address
  const shortenAddress = (address) => {
    return address.slice(0,6) + "..." + address.slice(-4);
  };

  // connect wallet
  const connectWallet = async () => {
    if(window.ethereum){

      try{
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts"
        });

        setWalletAddress(accounts[0]);

      }catch(error){
        console.log(error);
      }

    }else{
      alert("Please install MetaMask");
    }
  };

  // auto connect when page loads
  useEffect(() => {

    const checkConnection = async () => {

      if(window.ethereum){

        const accounts = await window.ethereum.request({
          method: "eth_accounts"
        });

        if(accounts.length > 0){
          setWalletAddress(accounts[0]);
        }

      }

    };

    checkConnection();

  }, []);

  // disconnect wallet
  const disconnectWallet = () => {
    setWalletAddress("");
  };

  return (

    <div className="min-h-screen bg-black text-white flex items-center justify-center">

      <div className="bg-gray-900 border border-gray-700 p-10 rounded-xl text-center w-400px">

        <h1 className="text-3xl font-bold mb-4">
          Connect Wallet
        </h1>

        <p className="text-gray-400 mb-6">
          Connect your wallet to support campaigns
        </p>

        {walletAddress ? (

          <div>

            <p className="text-green-400 mb-3">
              Wallet Connected
            </p>

            <p className="bg-gray-800 p-3 rounded-lg mb-5">
              {shortenAddress(walletAddress)}
            </p>

            <button
            onClick={disconnectWallet}
            className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-lg"
            >
              Disconnect Wallet
            </button>

          </div>

        ) : (

          <button
          onClick={connectWallet}
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold"
          >
            Connect Wallet
          </button>

        )}

      </div>

    </div>
  );
};

export default ConnectWallet;