import React, { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
const LoginPage = () => {
    const [isSignup, setIsSignup] = useState(false);
    const [form, setForm] = useState({ email: "", password: "", confirm: "" });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setError("");
        setSuccess("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        if (!form.email || !form.password || (isSignup && !form.confirm)) {
            setError("Please fill in all required fields.");
            return;
        }
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(form.email)) {
            setError("Invalid email.");
            return;
        }
        if (isSignup && form.password !== form.confirm) {
            setError("Passwords do not match.");
            return;
        }
        setSuccess(isSignup ? "Account created! You can now login." : "Login successful!");
        // Here you would call your API to login/signup
        setForm({ email: "", password: "", confirm: "" });
    };

    return (
        <>
            <Navigation />
            <main style={{ minHeight: '80vh', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '2rem 1rem' }}>
                {/* Login / Signup Form */}
                <form
                    onSubmit={handleSubmit}
                    style={{
                        background: "#181022",
                        borderRadius: 18,
                        padding: "2.5rem",
                        boxShadow: "0 8px 32px 0 rgba(100, 44, 221,0.25)",
                        width: "100%",
                        maxWidth: 400,
                        display: "flex",
                        flexDirection: "column",
                        gap: "1.2rem",
                        color: "#eee",
                    }}
                >
                    <h1
                        style={{
                            color: "#a78bfa",
                            fontSize: "2rem",
                            fontWeight: 800,
                            marginBottom: "0.5rem",
                            textAlign: "center",
                        }}
                    >
                        {isSignup ? "Create Account" : "Login"}
                    </h1>

                    <label style={{ color: "#ab9ecb" }}>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        autoComplete="off"
                        required
                        style={{
                            padding: "0.75rem 1rem",
                            borderRadius: 7,
                            border: "1.5px solid #6d28d9",
                            background: "#201838",
                            color: "#fff",
                            fontSize: "1rem",
                            outline: "none",
                        }}
                    />

                    <label style={{ color: "#ab9ecb" }}>Password</label>
                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        required
                        style={{
                            padding: "0.75rem 1rem",
                            borderRadius: 7,
                            border: "1.5px solid #6d28d9",
                            background: "#201838",
                            color: "#fff",
                            fontSize: "1rem",
                            outline: "none",
                        }}
                    />

                    {isSignup && (
                        <>
                            <label style={{ color: "#ab9ecb" }}>Confirm Password</label>
                            <input
                                type="password"
                                name="confirm"
                                value={form.confirm}
                                onChange={handleChange}
                                placeholder="Confirm password"
                                required
                                style={{
                                    padding: "0.75rem 1rem",
                                    borderRadius: 7,
                                    border: "1.5px solid #6d28d9",
                                    background: "#201838",
                                    color: "#fff",
                                    fontSize: "1rem",
                                    outline: "none",
                                }}
                            />
                        </>
                    )}

                    {error && (
                        <p style={{ color: "#f87171", margin: 0, fontWeight: "bold", fontSize: "1rem" }}>
                            {error}
                        </p>
                    )}

                    {success && (
                        <p style={{ color: "#34d399", margin: 0, fontWeight: "bold", fontSize: "1rem" }}>
                            {success}
                        </p>
                    )}

                    <button
                        type="submit"
                        style={{
                            background: "linear-gradient(90deg,#a78bfa 10%,#7c3aed 80%)",
                            color: "#fff",
                            padding: "0.9rem 1.5rem",
                            fontWeight: 700,
                            fontSize: "1.1rem",
                            borderRadius: 7,
                            border: "none",
                            cursor: "pointer",
                            marginTop: "0.5rem",
                            boxShadow: "0 2px 12px 0 #7c3aed66",
                            transition: "0.3s background",
                        }}
                    >
                        {isSignup ? "Create Account" : "Login"}
                    </button>

                    <div
                        style={{
                            marginTop: "1rem",
                            fontSize: "1rem",
                            textAlign: "center",
                        }}
                    >
                        {isSignup ? (
                            <>
                                Already have an account?{" "}
                                <span
                                    style={{ color: "#a78bfa", cursor: "pointer", fontWeight: 600 }}
                                    onClick={() => {
                                        setIsSignup(false);
                                        setError("");
                                        setSuccess("");
                                    }}
                                >
                                    Login
                                </span>
                            </>
                        ) : (
                            <>
                                Don&apos;t have an account?{" "}
                                <span
                                    style={{ color: "#a78bfa", cursor: "pointer", fontWeight: 600 }}
                                    onClick={() => {
                                        setIsSignup(true);
                                        setError("");
                                        setSuccess("");
                                    }}
                                >
                                    Create Account
                                </span>
                            </>
                        )}
                    </div>
                </form>
            </main>
            <Footer />
        </>
    );
};

export default LoginPage;
