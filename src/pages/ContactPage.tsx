import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import React, { useState } from "react";

const ContactPage = () => {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setError("");
        setSuccess("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.message) {
            setError("Please fill in all fields.");
            return;
        }
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(form.email)) {
            setError("Please enter a valid email address.");
            return;
        }
        setSuccess("Your message has been sent! We'll get back to you soon.");
        setForm({ name: "", email: "", message: "" });
    };

    return (
        <>
            <Navigation />
            <div
                style={{
                    width: "100vw",
                    minHeight: "85vh",
                    background: "#131016", // dark, almost black
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <form
                    onSubmit={handleSubmit}
                    style={{
                        background: "#181022", // card: slightly lighter black
                        boxShadow: "0 8px 32px 0 rgba(52,16,106,0.35)",
                        borderRadius: 18,
                        padding: "2.5rem 2.5rem",
                        width: "100%",
                        maxWidth: 480,
                        color: "#eee",
                        display: "flex",
                        flexDirection: "column",
                        gap: "1.1rem",
                    }}
                >
                    <h1
                        style={{
                            color: "#a78bfa", // bright purple
                            fontSize: "2.3rem",
                            fontWeight: 800,
                            marginBottom: "0.25rem",
                        }}
                    >
                        Contact Us
                    </h1>
                    <p
                        style={{
                            marginBottom: "1rem",
                            color: "#ab9ecb",
                            fontSize: "1.01rem",
                        }}
                    >
                        Have questions or feedback? Reach out and we’ll respond soon!
                    </p>

                    <label style={{ color: "#ab9ecb" }}>Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={form.name}
                        onChange={handleChange}
                        autoComplete="off"
                        style={{
                            padding: "0.75rem 1rem",
                            borderRadius: 7,
                            border: "1.5px solid #6d28d9", // purple border
                            fontSize: "1rem",
                            background: "#201838", // deep dark with slight purple hue
                            color: "#eee",
                            outline: "none",
                        }}
                    />
                    <label style={{ color: "#ab9ecb" }}>Email</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="you@email.com"
                        value={form.email}
                        onChange={handleChange}
                        autoComplete="off"
                        style={{
                            padding: "0.75rem 1rem",
                            borderRadius: 7,
                            border: "1.5px solid #6d28d9",
                            fontSize: "1rem",
                            background: "#201838",
                            color: "#eee",
                            outline: "none",
                        }}
                    />
                    <label style={{ color: "#ab9ecb" }}>Message</label>
                    <textarea
                        name="message"
                        placeholder="How can we help you?"
                        value={form.message}
                        onChange={handleChange}
                        rows={5}
                        style={{
                            padding: "0.75rem 1rem",
                            borderRadius: 7,
                            border: "1.5px solid #6d28d9",
                            fontSize: "1rem",
                            background: "#201838",
                            color: "#eee",
                            resize: "vertical",
                            outline: "none",
                        }}
                    />

                    {error && (
                        <p style={{ color: "#f87171", margin: 0, fontWeight: "bold" }}>{error}</p>
                    )}
                    {success && (
                        <p style={{ color: "#34d399", margin: 0, fontWeight: "bold" }}>{success}</p>
                    )}

                    <button
                        type="submit"
                        style={{
                            background: "linear-gradient(90deg,#a78bfa 10%,#7c3aed 80%)", // purple gradient
                            color: "#fff",
                            padding: "0.9rem 1.5rem",
                            fontWeight: 700,
                            fontSize: "1.1rem",
                            borderRadius: 7,
                            border: "none",
                            cursor: "pointer",
                            marginTop: "0.5rem",
                            transition: "background 0.3s",
                            boxShadow: "0 2px 12px 0 #7c3aed66",
                        }}
                    >
                        Send Message
                    </button>
                </form>
            </div>
            <Footer />
        </>
    );
};

export default ContactPage;
