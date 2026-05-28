import { useEffect, useState } from "react";
import "./App.css";

import Toast from "./Toast";
import Header from "./Header";
import SummaryCard from "./SummaryCard";
import ExpenseForm from "./ExpenseForm";
import Filter from "./Filter";
import ExpenseList from "./ExpenseList";
import ChartSection from "./ChartSection";

function App() {
  // Form State
  const [formData, setformData] = useState({
    description: "",
    amount: "",
    category: "",
    date: "",
    type: "income",
  });

  // Edit State
  const [editingId, setEditingId] = useState(null);

  // Expenses State with LocalStorage
  const [expenses, setExpenses] = useState(() => {
    try {
      const savedExpenses = localStorage.getItem("expenses");

      return savedExpenses ? JSON.parse(savedExpenses) : [];
    } catch (error) {
      return [];
    }
  });

  // Filter State
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Toast State
  const [toast, setToast] = useState([]);

  // Save Expenses to LocalStorage
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // Toast Notification
  const showToast = (message, type = "success") => {
    const id = Date.now();

    const newToast = {
      id,
      message,
      type,
    };

    setToast((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToast((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Remove Toast
  const removeToast = (id) => {
    setToast((prev) => prev.filter((t) => t.id !== id));
  };

  // Total Income
  const totalIncome = expenses
    .filter((exp) => exp.type === "income")
    .reduce((acc, curr) => acc + Number(curr.amount), 0);

  // Total Expense
  const totalExpenses = expenses
    .filter((exp) => exp.type === "expense")
    .reduce((acc, curr) => acc + Number(curr.amount), 0);

  // Net Balance
  const balance = totalIncome - totalExpenses;

  // Filtered Expenses
  const filteredExpenses = expenses.filter((exp) => {
    const matchesFilter = filter === "all" || exp.type === filter;

    const matchesSearch =
      exp.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.category.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 px-4 py-5 sm:px-6">
      {/* Toast */}
      <Toast toast={toast} removeToast={removeToast} />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <Header />

        {/* Summary Cards */}
        <SummaryCard
          totalIncome={totalIncome}
          totalExpenses={totalExpenses}
          balance={balance}
        />

        {/* Main Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 md:gap-8">
          {/* Left Side Form */}
          <div className="xl:col-span-2">
            <ExpenseForm
              formData={formData}
              setformData={setformData}
              editingId={editingId}
              setEditingId={setEditingId}
              expenses={expenses}
              setExpenses={setExpenses}
              showToast={showToast}
            />
          </div>

          {/* Right Side */}
          <div className="xl:col-span-3">
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl md:rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
              {/* Filter */}
              <Filter
                filter={filter}
                setFilter={setFilter}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
              />

              {/* Expense List */}
              <ExpenseList
                expenses={filteredExpenses}
                setExpenses={setExpenses}
                setformData={setformData}
                setEditingId={setEditingId}
                showToast={showToast}
              />

              <ChartSection expenses={expenses} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
