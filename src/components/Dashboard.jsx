import React from "react";
import {
    Wallet,
    TrendingUp,
    TrendingDown,
    PiggyBank
} from "lucide-react";

function Dashboard({ expenses }) {

    const totalIncome = expenses
        .filter(e => e.type === "INCOME")
        .reduce((sum, e) => sum + Number(e.amount), 0);

    const totalExpense = expenses
        .filter(e => e.type === "EXPENSE")
        .reduce((sum, e) => sum + Number(e.amount), 0);

    const balance = totalIncome - totalExpense;

    const currentMonth = new Date().toISOString().slice(0, 7);

    const monthlyTransactions = expenses.filter(
        e => e.expenseDate?.slice(0, 7) === currentMonth
    );

    const monthlyIncome = monthlyTransactions
        .filter(e => e.type === "INCOME")
        .reduce((sum, e) => sum + Number(e.amount), 0);

    const monthlyExpense = monthlyTransactions
        .filter(e => e.type === "EXPENSE")
        .reduce((sum, e) => sum + Number(e.amount), 0);

    const cards = [
        {
            title: "Total Income",
            amount: totalIncome,
            icon: <TrendingUp />,
            color: "green"
        },
        {
            title: "Total Expenses",
            amount: totalExpense,
            icon: <TrendingDown />,
            color: "red"
        },
        {
            title: "Total Balance",
            amount: balance,
            icon: <Wallet />,
            color: "blue"
        },
        {
            title: "Monthly Expenses",
            amount: monthlyExpense,
            icon: <PiggyBank />,
            color: "orange"
        }
    ];

    return (
        <div className="dashboard">

            <h1>Dashboard</h1>
            <p className="subtitle">
                Welcome to your personal finance tracker.
            </p>

            <div className="summary-grid">

                {cards.map((card, index) => (

                    <div className="summary-card" key={index}>

                        <div className={`card-icon ${card.color}`}>
                            {card.icon}
                        </div>

                        <p>{card.title}</p>

                        <h2>
                            ₹{card.amount.toLocaleString("en-IN", {
                                maximumFractionDigits: 2
                            })}
                        </h2>

                    </div>

                ))}

            </div>

            <div className="monthly-box">

                <h2>This Month</h2>

                <div className="monthly-details">

                    <p>
                        Monthly Income:
                        <strong className="income-text">
                            ₹{monthlyIncome.toLocaleString("en-IN")}
                        </strong>
                    </p>

                    <p>
                        Monthly Expenses:
                        <strong className="expense-text">
                            ₹{monthlyExpense.toLocaleString("en-IN")}
                        </strong>
                    </p>

                    <p>
                        Monthly Balance:
                        <strong>
                            ₹{(monthlyIncome - monthlyExpense)
                                .toLocaleString("en-IN")}
                        </strong>
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;