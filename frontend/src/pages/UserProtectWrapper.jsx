import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const UserProtectWrapper = ({ children }) => {
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        console.log(token); // Check what is being logged
        const user = localStorage.getItem("user");
        console.log(user);

        if (!token) {
            navigate('/login');
        }
    }, [navigate]);

    return <>{children}</>;
};

export default UserProtectWrapper;