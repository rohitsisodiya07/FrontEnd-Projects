import {
  Calendar,
  Edit2,
  Tag,
  Trash2,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";

const ExpenseList = ({
  expenses,
  setExpenses,
  setformData,
  setEditingId,
  showToast,
}) => {
  const handleDelete = (id) => {
    setExpenses((prev) => prev.filter((exp) => exp.id !== id));

    showToast("Entry deleted successfully", "success");
  };

  const handleEdit = (expense) => {
    setformData({
      description: expense.description,
      amount: expense.amount,
      category: expense.category,
      date: expense.date,
      type: expense.type,
    });

    setEditingId(expense.id);

    showToast("Edit mode enabled", "info");
  };

  if (expenses.length === 0) {
    return (
      <div className="p-6 sm:p-8 max-h-[600px] overflow-y-auto">
        <div className="text-center py-12 sm:py-16">
          <div className="p-5 sm:p-6 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-3xl inline-block mb-5 sm:mb-6">
            <Wallet className="w-14 h-14 sm:w-16 sm:h-16 text-purple-400" />
          </div>

          <p className="text-white text-xl sm:text-2xl font-semibold mb-2">
            No entries found
          </p>

          <p className="text-gray-500 text-sm sm:text-base">
            Start by adding your first transaction
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 max-h-[600px] overflow-y-auto space-y-4">
      {expenses.map((expense) => (
        <div
          key={expense.id}
          className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 p-4 sm:p-5 md:p-6 bg-gray-800/30 rounded-2xl border border-gray-700/50 hover:bg-gray-800/50 hover:border-gray-600/60 transition-all duration-200"
        >
          <div className="flex items-start sm:items-center gap-4 sm:gap-5 min-w-0">
            <div
              className={`p-3 sm:p-4 rounded-2xl shrink-0 ${
                expense.type === "income" ? "bg-green-500/20" : "bg-red-500/20"
              }`}
            >
              {expense.type === "income" ? (
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-green-400" />
              ) : (
                <TrendingDown className="w-5 h-5 sm:w-6 sm:h-6 text-red-400" />
              )}
            </div>

            <div className="min-w-0">
              <p className="font-semibold text-white text-base sm:text-lg capitalize break-words">
                {expense.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-400 mt-2">
                <span className="flex items-center">
                  <Tag className="w-4 h-4 mr-1 shrink-0" />
                  {expense.category}
                </span>

                <span className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1 shrink-0" />
                  {new Date(expense.date).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-3 sm:gap-4">
            <span
              className={`font-bold text-xl sm:text-2xl whitespace-nowrap ${
                expense.type === "income" ? "text-green-400" : "text-red-400"
              }`}
            >
              {expense.type === "income" ? "+" : "-"}$
              {Number(expense.amount).toFixed(2)}
            </span>

            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(expense)}
                className="p-2.5 sm:p-3 text-gray-400 hover:text-blue-400 hover:bg-blue-500/20 rounded-xl transition-all duration-200 active:scale-95"
              >
                <Edit2 className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              <button
                onClick={() => handleDelete(expense.id)}
                className="p-2.5 sm:p-3 text-gray-400 hover:text-red-400 hover:bg-red-500/20 rounded-xl transition-all duration-200 active:scale-95"
              >
                <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ExpenseList;
