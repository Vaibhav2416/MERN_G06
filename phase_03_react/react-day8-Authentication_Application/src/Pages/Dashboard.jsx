
import React, { useContext } from 'react';
import { AuthContext } from '../AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {

    const { user, logout } = useContext(AuthContext);

    const navigate = useNavigate();

    const handleLogout = () => {

        logout();

        navigate("/login");

    };

    return (
        <div className="container">

            <h1>Welcome, {user.name}!</h1>

            <p>Email: {user.email}</p>

            <h3>You are successfully logged in.</h3>

            <button onClick={handleLogout}>
                Logout
            </button>

        </div>
    );
};

export default Dashboard;
