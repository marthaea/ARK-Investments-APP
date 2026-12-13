import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";
import { createUserProfile } from "./userservice";
import { useNavigate } from "react-router-dom";  // For navigating after successful sign up
import './signup.css';  // Import external CSS for Sign Up page

const SignUp = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSignUp = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { user } = await createUserWithEmailAndPassword(auth, email, password);
            // Start the profile with the email, so the Profile page is not empty.
            await createUserProfile(user.uid, { email: user.email }).catch(() => {});
            alert("Sign Up successful!");
            navigate("/login");  // Navigate back to login page after successful sign up
        } catch (error) {
            console.error("Error signing up:", error);
            alert("Sign Up failed! Please check your details.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="signup-container">
            <h2 className="signup-title">Sign Up</h2>
            <form onSubmit={handleSignUp} className="signup-form">
                <input
                    type="email"
                    className="input-field"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                />
                <input
                    type="password"
                    className="input-field"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="new-password"
                    minLength={6}
                    required
                />
                <button type="submit" className="submit-button" disabled={loading}>
                    {loading ? "Signing up..." : "Sign Up"}
                </button>
            </form>
        </div>
    );
};

export default SignUp;
