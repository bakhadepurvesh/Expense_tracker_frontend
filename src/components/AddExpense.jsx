import React, { useEffect, useState } from "react";

const expenseCategories = [
    "RENT",
    "FOOD",
    "BILLS",
    "COLLEGE_FEE",
    "COLLEGE_EXAM_FEE",
    "PERSONAL_TRANSPORT",
    "COLLEGE_TRANSPORT",
    "SHOPPING",
    "FUN",
    "INVESTMENT",
    "OTHER"
];

const incomeCategories = [
    "SALARY",
    "FREELANCE",
    "BUSINESS",
    "GIFT",
    "OTHER"
];

function AddExpense({ onSave, editing, onCancel }) {

    const [form, setForm] = useState({
        title: "",
        amount: "",
        type: "EXPENSE",
        category: "FOOD",
        paymentMethod: "PHONEPE",
        expenseDate: new Date().toLocaleDateString("en-CA"),
        description: ""
    });

    useEffect(() => {

        if (editing) {
            setForm({
                ...editing,
                amount: String(editing.amount)
            });
        }

    }, [editing]);

    const categories =
        form.type === "INCOME"
            ? incomeCategories
            : expenseCategories;

    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value,
            ...(name === "type" ? {
                category: value === "INCOME" ? "SALARY" : "FOOD"
            } : {})
        }));
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        if (Number(form.amount) <= 0) {
            alert("Amount must be greater than zero");
            return;
        }

        onSave({
            ...form,
            amount: Number(form.amount)
        });

        if (!editing) {
            setForm({
                title: "",
                amount: "",
                type: "EXPENSE",
                category: "FOOD",
                paymentMethod: "PHONEPE",
                expenseDate: new Date().toLocaleDateString("en-CA"),
                description: ""
            });
        }
    };

    return (

        <div className="form-container">

            <h1>{editing ? "Edit Transaction" : "Add Transaction"}</h1>

            <form onSubmit={handleSubmit}>

                <label>Transaction Type</label>

                <select
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                >
                    <option value="EXPENSE">Expense</option>
                    <option value="INCOME">Income</option>
                </select>

                <label>Title</label>

                <input
                    name="title"
                    placeholder="Enter title"
                    value={form.title}
                    onChange={handleChange}
                    required
                />

                <label>Amount (₹)</label>

                <input
                    type="number"
                    name="amount"
                    placeholder="Enter amount"
                    min="0.01"
                    step="0.01"
                    value={form.amount}
                    onChange={handleChange}
                    required
                />

                <label>Category</label>

                <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                >
                    {categories.map(category => (
                        <option key={category} value={category}>
                            {category.replaceAll("_", " ")}
                        </option>
                    ))}
                </select>

                <label>Payment Method</label>

                <select
                    name="paymentMethod"
                    value={form.paymentMethod}
                    onChange={handleChange}
                >
                    <option value="PHONEPE">PhonePe</option>
                    <option value="CASH">Cash</option>
                </select>

                <label>Date</label>

                <input
                    type="date"
                    name="expenseDate"
                    value={form.expenseDate}
                    onChange={handleChange}
                    required
                />

                <label>Description</label>

                <textarea
                    name="description"
                    placeholder="Enter description"
                    value={form.description || ""}
                    onChange={handleChange}
                />

                <button className="primary-btn" type="submit">
                    {editing ? "Update Transaction" : "Save Transaction"}
                </button>

                {editing && (
                    <button
                        type="button"
                        className="cancel-btn"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>
                )}

            </form>

        </div>
    );
}

export default AddExpense;