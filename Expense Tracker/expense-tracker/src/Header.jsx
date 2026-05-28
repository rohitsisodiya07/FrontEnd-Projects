import { Wallet } from "lucide-react";

const Header = () => {
  return (
    <header className="relative text-center mb-10 md:mb-14 px-4 overflow-hidden">
      <div className="absolute inset-0 flex justify-center -z-10">
        <div className="w-72 h-72 bg-emerald-500/20 blur-3xl rounded-full"></div>
      </div>

      <div className="flex items-center justify-center mb-5 md:mb-6">
        <div className="group p-4 md:p-5 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-3xl shadow-2xl shadow-emerald-500/30 transition-all duration-300 hover:scale-105 hover:rotate-3">
          <Wallet className="w-10 h-10 md:w-12 md:h-12 text-white" />
        </div>
      </div>

      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent tracking-tight mb-4">
        MoneyFlow
      </h1>

      <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-xl md:max-w-2xl mx-auto leading-relaxed">
        Master your finances with style and track every income & expense
        effortlessly across all your devices.
      </p>
    </header>
  );
};

export default Header;
