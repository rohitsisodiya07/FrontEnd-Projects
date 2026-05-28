import { AlertCircle, Plus, TrendingDown, TrendingUp } from "lucide-react";
import React, { useState } from "react";
import { categories } from "./util/category";

const ExpenseForm = ({
  formData,
  setformData,
  editingId,
  setEditingId,
  expenses,
  setExpenses,
  showToast,
}) => {
  const [error, setError] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = "Amount must be greater than 0";
    }

    if (!formData.category) {
      newErrors.category = "Category is required";
    }

    if (!formData.date) {
      newErrors.date = "Date is required";
    }

    setError(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const resetForm = () => {
    setformData({
      description: "",
      amount: "",
      category: "",
      date: "",
      type: "income",
    });

    setError({});
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      showToast("Please fix the errors in the form", "error");
      return;
    }

    const expenseData = {
      ...formData,
      amount: parseFloat(formData.amount),
      id: editingId || Date.now(),
    };

    if (editingId) {
      setExpenses((prev) =>
        prev.map((exp) => (exp.id === editingId ? expenseData : exp)),
      );

      setEditingId(null);

      showToast("Entry updated successfully", "success");
    } else {
      setExpenses([...expenses, expenseData]);

      showToast(
        `${
          formData.type === "income" ? "Income" : "Expense"
        } added successfully`,
        "success",
      );
    }

    resetForm();
  };

  const cancelEdit = () => {
    setEditingId(null);

    resetForm();

    showToast("Edit cancelled", "info");
  };

  return (
    <div className="bg-white/5 backdrop-blur-lg rounded-2xl md:rounded-3xl p-5 sm:p-6 md:p-8 border border-white/10 shadow-xl">
      <div className="flex items-center text-xl sm:text-2xl font-bold text-white mb-6 md:mb-8">
        <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl mr-3 shadow-lg">
          <Plus className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
        </div>

        {editingId ? "Edit Entry" : "Add New Entry"}
      </div>

      <div className="space-y-5 md:space-y-6">
        <div>
          <label className="block text-gray-300 text-xs sm:text-sm font-semibold mb-3 uppercase tracking-wide">
            Entry Type
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label
              className={`flex items-center justify-center py-3 px-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${
                formData.type === "expense"
                  ? "border-red-500 bg-red-500/10 text-red-300"
                  : "border-gray-600 text-gray-400 bg-gray-800/40 hover:border-gray-500"
              }`}
            >
              <input
                type="radio"
                name="type"
                value="expense"
                className="hidden"
                checked={formData.type === "expense"}
                onChange={(e) => {
                  setformData({
                    ...formData,
                    type: e.target.value,
                    category: "",
                  });

                  setError({});
                }}
              />

              <TrendingDown className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />

              <span className="font-medium text-sm sm:text-base">Expense</span>
            </label>

            <label
              className={`flex items-center justify-center py-3 px-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${
                formData.type === "income"
                  ? "border-green-500 bg-green-500/10 text-green-300"
                  : "border-gray-600 text-gray-400 bg-gray-800/40 hover:border-gray-500"
              }`}
            >
              <input
                type="radio"
                name="type"
                value="income"
                className="hidden"
                checked={formData.type === "income"}
                onChange={(e) => {
                  setformData({
                    ...formData,
                    type: e.target.value,
                    category: "",
                  });

                  setError({});
                }}
              />

              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />

              <span className="font-medium text-sm sm:text-base">Income</span>
            </label>
          </div>
        </div>

        <div>
          <label className="block text-gray-300 text-xs sm:text-sm font-semibold mb-3 uppercase tracking-wide">
            Description
          </label>

          <input
            type="text"
            value={formData.description}
            onChange={(e) => {
              setformData({
                ...formData,
                description: e.target.value,
              });

              if (error.description) {
                setError({ ...error, description: "" });
              }
            }}
            placeholder="What's this for?"
            className={`w-full px-4 sm:px-5 py-3 sm:py-4 bg-gray-800/40 border-2 rounded-2xl text-white placeholder:text-gray-500 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all ${
              error.description ? "border-red-500" : "border-gray-600"
            }`}
          />

          {error.description && (
            <p className="text-red-400 text-sm mt-2 flex items-center">
              <AlertCircle className="w-4 h-4 mr-1" />
              {error.description}
            </p>
          )}
        </div>

        <div>
          <label className="block text-gray-300 text-xs sm:text-sm font-semibold mb-3 uppercase tracking-wide">
            Amount
          </label>

          <div className="relative">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400">
              $
            </span>

            <input
              type="number"
              value={formData.amount}
              onChange={(e) => {
                setformData({
                  ...formData,
                  amount: e.target.value,
                });

                if (error.amount) {
                  setError({ ...error, amount: "" });
                }
              }}
              step="0.01"
              placeholder="0.00"
              className={`w-full pl-10 pr-4 sm:pr-5 py-3 sm:py-4 bg-gray-800/40 border-2 rounded-2xl text-white placeholder:text-gray-500 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all ${
                error.amount ? "border-red-500" : "border-gray-600"
              }`}
            />
          </div>

          {error.amount && (
            <p className="text-red-400 text-sm mt-2 flex items-center">
              <AlertCircle className="w-4 h-4 mr-1" />
              {error.amount}
            </p>
          )}
        </div>

        <div>
          <label className="block text-gray-300 text-xs sm:text-sm font-semibold mb-3 uppercase tracking-wide">
            Category
          </label>

          <select
            value={formData.category}
            onChange={(e) => {
              setformData({
                ...formData,
                category: e.target.value,
              });

              if (error.category) {
                setError({ ...error, category: "" });
              }
            }}
            className={`w-full px-4 sm:px-5 py-3 sm:py-4 bg-gray-800/40 border-2 rounded-2xl text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all ${
              error.category ? "border-red-500" : "border-gray-600"
            }`}
          >
            <option value="">Choose Category</option>

            {categories[formData.type].map((item) => (
              <option key={item} value={item} className="bg-gray-900">
                {item}
              </option>
            ))}
          </select>

          {error.category && (
            <p className="text-red-400 text-sm mt-2 flex items-center">
              <AlertCircle className="w-4 h-4 mr-1" />
              {error.category}
            </p>
          )}
        </div>

        <div>
          <label className="block text-gray-300 text-xs sm:text-sm font-semibold mb-3 uppercase tracking-wide">
            Date
          </label>

          <input
            type="date"
            value={formData.date}
            onChange={(e) => {
              setformData({
                ...formData,
                date: e.target.value,
              });

              if (error.date) {
                setError({ ...error, date: "" });
              }
            }}
            className={`w-full px-4 sm:px-5 py-3 sm:py-4 bg-gray-800/40 border-2 rounded-2xl text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all ${
              error.date ? "border-red-500" : "border-gray-600"
            }`}
          />

          {error.date && (
            <p className="text-red-400 text-sm mt-2 flex items-center">
              <AlertCircle className="w-4 h-4 mr-1" />
              {error.date}
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
          <button
            type="button"
            onClick={handleSubmit}
            className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3.5 px-5 rounded-2xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-200 hover:scale-[1.02] active:scale-95 shadow-lg"
          >
            {editingId ? "Update Entry" : "Add Entry"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              className="sm:w-auto w-full px-6 py-3.5 border-2 border-gray-600 text-gray-300 rounded-2xl hover:bg-gray-800/40 hover:border-gray-500 transition-all duration-200"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExpenseForm;
