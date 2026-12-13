import React from "react";
import { Pencil, Trash2 } from "lucide-react";

function ExpenseHistory({ expenses, onEdit, onDelete }) {

    return (

        <div className="history-container">

            <h1>Transaction History</h1>

            <div className="table-wrapper">

                <table>

                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Type</th>
                            <th>Category</th>
                            <th>Amount</th>
                            <th>Payment</th>
                            <th>Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {expenses.map(expense => (

                            <tr key={expense.id}>

                                <td>{expense.title}</td>

                                <td>
                                    <span className={
                                        expense.type === "INCOME"
                                            ? "income-badge"
                                            : "expense-badge"
                                    }>
                                        {expense.type}
                                    </span>
                                </td>

                                <td>
                                    {expense.category.replaceAll("_", " ")}
                                </td>

                                <td>
                                    <strong className={
                                        expense.type === "INCOME"
                                            ? "income-text"
                                            : "expense-text"
                                    }>
                                        {expense.type === "INCOME" ? "+" : "-"}
                                        ₹{Number(expense.amount).toLocaleString("en-IN")}
                                    </strong>
                                </td>

                                <td>{expense.paymentMethod}</td>

                                <td>{expense.expenseDate}</td>

                                <td className="action-buttons">

                                    <button onClick={() => onEdit(expense)}>
                                        <Pencil size={17} />
                                    </button>

                                    <button onClick={() => onDelete(expense.id)}>
                                        <Trash2 size={17} />
                                    </button>

                                </td>

                            </tr>

                        ))}

                        {expenses.length === 0 && (
                            <tr>
                                <td colSpan="7">
                                    No transactions found.
                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default ExpenseHistory;