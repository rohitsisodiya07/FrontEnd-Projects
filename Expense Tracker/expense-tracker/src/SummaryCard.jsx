import { DollarSign, TrendingDown, TrendingUp } from "lucide-react";

const SummaryCard = ({ totalIncome, totalExpenses, balance }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-10 md:mb-12">
      <div className="bg-gradient-to-r from-emerald-500/10 to-emerald-600/10 backdrop-blur-sm rounded-2xl md:rounded-3xl p-5 sm:p-6 md:p-8 border border-emerald-500/20 shadow-xl hover:scale-[1.02] transition-all duration-300">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-emerald-300 text-xs sm:text-sm font-medium uppercase tracking-wide">
              Total Income
            </p>

            <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-emerald-400 mt-2 break-words">
              ${totalIncome.toFixed(2)}
            </p>
          </div>

          <div className="p-3 sm:p-4 bg-emerald-500/20 rounded-2xl shrink-0">
            <TrendingUp className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-emerald-400" />
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-red-500/10 to-red-600/10 backdrop-blur-sm rounded-2xl md:rounded-3xl p-5 sm:p-6 md:p-8 border border-red-500/20 shadow-xl hover:scale-[1.02] transition-all duration-300">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-red-300 text-xs sm:text-sm font-medium uppercase tracking-wide">
              Total Expenses
            </p>

            <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-red-400 mt-2 break-words">
              ${totalExpenses.toFixed(2)}
            </p>
          </div>

          <div className="p-3 sm:p-4 bg-red-500/20 rounded-2xl shrink-0">
            <TrendingDown className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-red-400" />
          </div>
        </div>
      </div>

      <div
        className={`bg-gradient-to-r ${
          balance >= 0
            ? "from-blue-500/10 to-blue-600/10 border-blue-500/20"
            : "from-orange-500/10 to-orange-600/10 border-orange-500/20"
        } backdrop-blur-sm rounded-2xl md:rounded-3xl p-5 sm:p-6 md:p-8 border shadow-xl hover:scale-[1.02] transition-all duration-300`}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p
              className={`text-xs sm:text-sm font-medium uppercase tracking-wide ${
                balance >= 0 ? "text-blue-300" : "text-orange-300"
              }`}
            >
              Net Balance
            </p>

            <p
              className={`text-2xl sm:text-3xl md:text-4xl font-bold mt-2 break-words ${
                balance >= 0 ? "text-blue-400" : "text-orange-400"
              }`}
            >
              {balance >= 0 ? "+" : "-"}${Math.abs(balance).toFixed(2)}
            </p>
          </div>

          <div
            className={`p-3 sm:p-4 rounded-2xl shrink-0 ${
              balance >= 0 ? "bg-blue-500/20" : "bg-orange-500/20"
            }`}
          >
            <DollarSign
              className={`w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 ${
                balance >= 0 ? "text-blue-400" : "text-orange-400"
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
