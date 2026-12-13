import React, { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import AddExpense from "./components/AddExpense";
import ExpenseHistory from "./components/ExpenseHistory";
import ExpenseChart from "./components/ExpenseChart";

import api from "./services/api";

import "./App.css";

function App() {

    const [expenses, setExpenses] = useState([]);
    const [page, setPage] = useState("dashboard");
    const [editing, setEditing] = useState(null);
    const [loading, setLoading] = useState(true);

    // Load all transactions
    const fetchExpenses = async () => {

        try {

            const response = await api.get("");

            setExpenses(response.data);

        } catch (error) {

            console.error(error);
            alert("Unable to load transactions. Check backend.");

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchExpenses();
    }, []);

    // Add or Update
    const saveExpense = async (data) => {

        try {

            if (editing) {

                await api.put(`/${editing.id}`, data);

                alert("Transaction updated successfully!");

            } else {

                await api.post("", data);

                alert("Transaction added successfully!");

            }

            setEditing(null);

            await fetchExpenses();

            setPage("history");

        } catch (error) {

            console.error(error);
            alert("Unable to save transaction.");

        }
    };

    // Edit
    const handleEdit = (expense) => {

        setEditing(expense);

        setPage("add");
    };

    // Delete
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this transaction?"
        );

        if (!confirmDelete) return;

        try {

            await api.delete(`/${id}`);

            await fetchExpenses();

            alert("Transaction deleted successfully!");

        } catch (error) {

            console.error(error);
            alert("Unable to delete transaction.");

        }
    };

    const handlePageChange = (newPage) => {

        setEditing(null);
        setPage(newPage);

    };

    return (

        <div className="app">

            <Navbar
                page={page}
                setPage={handlePageChange}
            />

            <main className="main-content">

                {loading ? (

                    <h2>Loading transactions...</h2>

                ) : (

                    <>
                        {page === "dashboard" && (
                            <Dashboard expenses={expenses} />
                        )}

                        {page === "add" && (
                            <AddExpense
                                key={editing?.id || "new"}
                                onSave={saveExpense}
                                editing={editing}
                                onCancel={() => handlePageChange("history")}
                            />
                        )}

                        {page === "history" && (
                            <ExpenseHistory
                                expenses={expenses}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        )}

                        {page === "reports" && (
                            <ExpenseChart expenses={expenses} />
                        )}
                    </>

                )}

            </main>

        </div>
    );
}

export default App;