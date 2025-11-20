import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import ListSV from './components/ListSV';

const ProtectedRoute = ({ children, isLoggedIn }) => {
    if (!isLoggedIn) {
        return <Navigate to="/login" replace />;
    }
    return children;
};

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(
        localStorage.getItem('isAuthenticated') === 'true'
    );

    return (
        <div className="app-container">
            <Routes>
                <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
                
                <Route path="/" element={<Navigate to={isLoggedIn ? "/listSV" : "/login"} replace />} />
                
                <Route
                    path="/listSV"
                    element={
                        <ProtectedRoute isLoggedIn={isLoggedIn}>
                            <ListSV setIsLoggedIn={setIsLoggedIn} />
                        </ProtectedRoute>
                    }
                />
                
                <Route path="*" element={<h1>404 - Không tìm thấy trang</h1>} />
            </Routes>
        </div>
    );
}

export default App;