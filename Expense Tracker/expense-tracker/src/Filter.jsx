import { Search } from "lucide-react";

const Filter = ({ filter, setFilter, searchTerm, setSearchTerm }) => {
  const filters = ["all", "income", "expense"];

  return (
    <div className="p-4 sm:p-6 border-b border-white/10 space-y-4">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

        <input
          type="text"
          placeholder="Search transactions..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-gray-800/40 border border-gray-700 rounded-2xl text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all"
        />
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 bg-gray-800/40 rounded-2xl p-2">
        {filters.map((item) => {
          const isActive = filter === item;

          return (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`flex-1 py-3 px-5 rounded-xl text-sm sm:text-base font-semibold capitalize transition-all duration-200 active:scale-95 ${
                isActive
                  ? item === "income"
                    ? "bg-green-500 text-white shadow-lg shadow-green-500/20"
                    : item === "expense"
                      ? "bg-red-500 text-white shadow-lg shadow-red-500/20"
                      : "bg-purple-500 text-white shadow-lg shadow-purple-500/20"
                  : "text-gray-400 hover:text-white hover:bg-gray-700/50"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Filter;
