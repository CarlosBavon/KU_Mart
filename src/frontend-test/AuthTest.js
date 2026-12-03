import React, { useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api";

function AuthTest() {
    const [mode, setMode] = useState("register");
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [accountType, setAccountType] = useState("buyer");
    const [message, setMessage] = useState("");
    const [user, setUser] = useState(null);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setMessage("");

        try {
            const endpoint = mode === "register" ? "/auth/register" : "/auth/login";
            const payload = mode === "register"
                ? { fullName, email, password, accountType }
                : { email, password };

            const response = await axios.post(`${API}${endpoint}`, payload);

            localStorage.setItem("kuMartToken", response.data.token);
            setUser(response.data.user);
            setMessage(response.data.message);
        } catch (error) {
            setMessage(error.response?.data?.message || "Something went wrong");
        }
    };

    const checkLogin = async () => {
        try {
            const token = localStorage.getItem("kuMartToken");
            const response = await axios.get(`${API}/auth/me`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUser(response.data.user);
            setMessage(`Logged in as ${response.data.user.fullName}`);
        } catch (error) {
            setMessage(error.response?.data?.message || "Could not verify login");
        }
    };

    const logout = () => {
        localStorage.removeItem("kuMartToken");
        setUser(null);
        setMessage("Logged out");
    };

    return (
        <main>
            <h1>KU Mart Authentication Test</h1>

            <button type="button" onClick={() => { setMode("register"); setMessage(""); }}>
                Register
            </button>
            <button type="button" onClick={() => { setMode("login"); setMessage(""); }}>
                Login
            </button>

            <form onSubmit={handleSubmit}>
                {mode === "register" && (
                    <p>
                        <label>Full name</label><br />
                        <input value={fullName} onChange={(e) => setFullName(e.target.value)} required />
                    </p>
                )}

                {mode === "register" && (
                    <p>
                        <label>Account type</label><br />
                        <select value={accountType} onChange={(e) => setAccountType(e.target.value)}>
                            <option value="buyer">Buyer</option>
                            <option value="seller">Seller</option>
                        </select>
                    </p>
                )}

                <p>
                    <label>Email</label><br />
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </p>

                <p>
                    <label>Password</label><br />
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </p>

                <button type="submit">{mode === "register" ? "Create account" : "Login"}</button>
            </form>

            <button type="button" onClick={checkLogin}>Check current login</button>
            <button type="button" onClick={logout}>Logout</button>

            {message && <p>{message}</p>}
            {user && (
                <section>
                    <h2>Account details</h2>
                    <p>Name: {user.fullName}</p>
                    <p>Email: {user.email}</p>
                    <p>Role: {user.role}</p>
                </section>
            )}
        </main>
    );
}

export default AuthTest;
