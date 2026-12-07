
import React, { useContext, useState } from 'react';
import { AuthContext } from '../AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {

    const { register } = useContext(AuthContext);

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    const handleRegister = (e) => {
        e.preventDefault();
        // Check empty fields
        if (!name || !email || !password || !confirmPassword) {
            setError("All fields are required");
            return;
        }

        // Password length validation
        if (password.length < 6) {
            setError("Password must be at least 6 characters");
            return;
        }
        // Register user
        register(name, email, password);

        alert("Registration Successful!");

        // Navigate to Login page
        navigate("/login");
    };

    return (
        <div className="container">

            <h2>Student Registration</h2>

            <form onSubmit={handleRegister}>

                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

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
                    Register
                </button>

            </form>

            <p>
                Already have an account?
                <Link to="/login"> Login</Link>
            </p>

        </div>
    );
};

export default Register;
