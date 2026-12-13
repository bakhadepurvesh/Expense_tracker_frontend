import React from "react";
import { Wallet, LayoutDashboard, History, PlusCircle } from "lucide-react";

function Navbar({ page, setPage }) {

    return (
        <nav className="navbar">

            <div className="logo">
                <Wallet size={25} />
                <span>ExpenseTracker</span>
            </div>

            <div className="nav-links">

                <button
                    className={page === "dashboard" ? "active" : ""}
                    onClick={() => setPage("dashboard")}
                >
                    <LayoutDashboard size={18} />
                    Dashboard
                </button>

                <button
                    className={page === "add" ? "active" : ""}
                    onClick={() => setPage("add")}
                >
                    <PlusCircle size={18} />
                    Add Transaction
                </button>

                <button
                    className={page === "history" ? "active" : ""}
                    onClick={() => setPage("history")}
                >
                    <History size={18} />
                    History
                </button>

            </div>

        </nav>
    );
}

export default Navbar;