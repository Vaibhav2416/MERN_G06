
import React, { useContext, useState } from 'react';
import { AuthContext } from '../AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const handleLogin = (e) => {
        e.preventDefault();
        // Check empty fields
        if (!email || !password) {
            setError("Please fill all fields");
            return;
        }
        // Check registered user credentials
        const result = login(email, password);
        if (result) {
            alert("Login Successful!");
            // Navigate to Dashboard
            navigate("/dashboard");
        } else {
            setError("Invalid Email or Password");
        }
    };

    return (
        <div className="container">

            <h2>Student Login</h2>

            <form onSubmit={handleLogin}>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {error && <p className="error">{error}</p>}

                <button type="submit">
                    Login
                </button>

            </form>

            <p>
                Don't have an account?
                <Link to="/register"> Register</Link>
            </p>

        </div>
    );
};

export default Login;
