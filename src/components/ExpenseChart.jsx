import React from "react";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Legend
} from "recharts";

function ExpenseChart({ expenses }) {

    const expenseTransactions = expenses.filter(
        e => e.type === "EXPENSE"
    );

    const categoryData = Object.values(
        expenseTransactions.reduce((acc, expense) => {

            const category = expense.category;

            if (!acc[category]) {
                acc[category] = {
                    name: category.replaceAll("_", " "),
                    amount: 0
                };
            }

            acc[category].amount += Number(expense.amount);

            return acc;

        }, {})
    );

    const monthlyData = Array.from({ length: 6 }, (_, i) => {

        const date = new Date();
        date.setDate(1);
        date.setMonth(date.getMonth() - (5 - i));

        const month = date.toISOString().slice(0, 7);

        const monthTransactions = expenses.filter(
            e => e.expenseDate?.slice(0, 7) === month
        );

        return {
            month: date.toLocaleString("en-IN", { month: "short" }),

            Income: monthTransactions
                .filter(e => e.type === "INCOME")
                .reduce((sum, e) => sum + Number(e.amount), 0),

            Expense: monthTransactions
                .filter(e => e.type === "EXPENSE")
                .reduce((sum, e) => sum + Number(e.amount), 0)
        };
    });

    const COLORS = [
        "#16a34a",
        "#3b82f6",
        "#f97316",
        "#a855f7",
        "#eab308",
        "#ec4899",
        "#64748b"
    ];

    return (

        <div className="charts-container">

            <h1>Expense Reports</h1>

            <div className="chart-grid">

                <div className="chart-card">

                    <h2>Category-wise Expenses</h2>

                    <ResponsiveContainer width="100%" height={300}>

                        <PieChart>

                            <Pie
                                data={categoryData}
                                dataKey="amount"
                                nameKey="name"
                                outerRadius={100}
                                label
                            >
                                {categoryData.map((entry, index) => (
                                    <Cell
                                        key={entry.name}
                                        fill={COLORS[index % COLORS.length]}
                                    />
                                ))}
                            </Pie>

                            <Tooltip />

                        </PieChart>

                    </ResponsiveContainer>

                </div>

                <div className="chart-card">

                    <h2>Monthly Income vs Expenses</h2>

                    <ResponsiveContainer width="100%" height={300}>

                        <BarChart data={monthlyData}>

                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis dataKey="month" />

                            <YAxis />

                            <Tooltip />

                            <Legend />

                            <Bar dataKey="Income" fill="#16a34a" />

                            <Bar dataKey="Expense" fill="#ef4444" />

                        </BarChart>

                    </ResponsiveContainer>

                </div>

            </div>

        </div>
    );
}

export default ExpenseChart;