import { useState } from "react";
import { Link } from "react-router-dom";
import { IoFlashOutline, IoMenuOutline, IoCloseOutline } from "react-icons/io5";
import { CiWallet } from "react-icons/ci";

const Navbar = ({ scrollToCategory, walletAddress, connectWallet, disconnectWallet }) => {
  const [isOpen, setIsOpen] = useState(false);
  const shortenAddress = (address) => address.slice(0, 6) + "..." + address.slice(-4);

  return (
    <nav className="flex items-center justify-between sticky top-0 z-50 px-6 py-4 shadow-md w-full bg-black">
      
      {/* Logo */}
      <div className="flex items-center z-50">
        <div className="bg-blue-600 rounded-2xl p-2 md:p-3 flex items-center text-xl text-white">
          <IoFlashOutline />
        </div>
        <span className="mx-2 text-xl font-bold text-white">FundChain</span>
      </div>

      {/* Desktop Links - Hidden on Mobile */}
      <div className="hidden md:flex flex-1 justify-center space-x-8">
        <Link to="/" className="text-white hover:text-blue-600 transition-colors">Home</Link>
        <Link to="/explore" className="text-white hover:text-blue-600 transition-colors">Explore</Link>
        <Link to="/create" className="text-white hover:text-blue-600 transition-colors">Create</Link>
        <Link to="/dashboard" className="text-white hover:text-blue-600 transition-colors">Dashboard</Link>
      </div>

      {/* Wallet & Mobile Toggle */}
      <div className="flex items-center gap-4">
        {/* Desktop Wallet - Hidden on extra small screens */}
        <div className="hidden sm:block">
          {walletAddress ? (
            <div className="flex items-center gap-2">
              <span className="bg-blue-600 p-2 px-4 rounded-xl text-white text-sm">
                {shortenAddress(walletAddress)}
              </span>
              <button onClick={disconnectWallet} className="hidden lg:block text-white border border-blue-600 p-2 px-4 rounded-xl hover:bg-blue-600 transition-all">
                Disconnect
              </button>
            </div>
          ) : (
            <button onClick={connectWallet} className="bg-blue-600 text-white rounded-2xl p-2 px-4 flex items-center hover:bg-blue-700 transition-all">
              <CiWallet className="text-2xl"/>
              <span className="ml-2">Connect</span>
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="text-white text-3xl md:hidden focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <IoCloseOutline /> : <IoMenuOutline />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <div className={`fixed top-0 left-0 w-full h-screen bg-black flex flex-col items-center justify-center space-y-8 transition-transform duration-300 md:hidden ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
        <Link onClick={() => setIsOpen(false)} to="/" className="text-2xl text-white">Home</Link>
        <Link onClick={() => setIsOpen(false)} to="/explore" className="text-2xl text-white">Explore</Link>
        <Link onClick={() => setIsOpen(false)} to="/create" className="text-2xl text-white">Create</Link>
        <Link onClick={() => setIsOpen(false)} to="/dashboard" className="text-2xl text-white">Dashboard</Link>
        
        {/* Mobile Wallet Button (Visible only in mobile menu) */}
        {!walletAddress ? (
            <button onClick={connectWallet} className="bg-blue-600 text-white rounded-2xl p-4 px-8 flex items-center">
               <CiWallet className="text-2xl mr-2"/> Connect Wallet
            </button>
        ) : (
            <button onClick={disconnectWallet} className="text-red-500 border border-red-500 p-4 px-8 rounded-xl">
              Disconnect
            </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;