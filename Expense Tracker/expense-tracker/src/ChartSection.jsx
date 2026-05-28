import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const ChartSection = ({ expenses }) => {
  const monthlyData = {};

  expenses.forEach((item) => {
    const month = new Date(item.date).toLocaleString("default", {
      month: "short",
    });

    if (!monthlyData[month]) {
      monthlyData[month] = {
        month,
        income: 0,
        expense: 0,
      };
    }

    if (item.type === "income") {
      monthlyData[month].income += Number(item.amount);
    } else {
      monthlyData[month].expense += Number(item.amount);
    }
  });

  const chartData = Object.values(monthlyData);

  return (
    <div className="bg-white/5 backdrop-blur-lg rounded-2xl md:rounded-3xl border border-white/10 shadow-2xl p-5 sm:p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white text-xl sm:text-2xl font-bold">
            Financial Analytics
          </h2>

          <p className="text-gray-400 text-sm mt-1">
            Monthly income & expense overview
          </p>
        </div>
      </div>

      <div className="h-[320px] sm:h-[380px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4} />

                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>

              <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4} />

                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#374151"
              opacity={0.3}
            />

            <XAxis
              dataKey="month"
              stroke="#9ca3af"
              tickLine={false}
              axisLine={false}
            />

            <YAxis stroke="#9ca3af" tickLine={false} axisLine={false} />

            <Tooltip
              contentStyle={{
                background: "#111827",
                border: "1px solid #374151",
                borderRadius: "16px",
                color: "#fff",
              }}
            />

            <Area
              type="monotone"
              dataKey="income"
              stroke="#22c55e"
              fillOpacity={1}
              fill="url(#incomeGradient)"
              strokeWidth={3}
            />

            <Area
              type="monotone"
              dataKey="expense"
              stroke="#ef4444"
              fillOpacity={1}
              fill="url(#expenseGradient)"
              strokeWidth={3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-center gap-6 mt-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>

          <span className="text-gray-300 text-sm">Income</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>

          <span className="text-gray-300 text-sm">Expense</span>
        </div>
      </div>
    </div>
  );
};

export default ChartSection;
