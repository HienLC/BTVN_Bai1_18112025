import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SVForm from './SVForm';
import SVTable from './SVTable';
import { initialStudents } from '../data';

function ListSV({ setIsLoggedIn }) {
    const [students, setStudents] = useState(() => {
        const savedStudents = localStorage.getItem('students');
        return savedStudents ? JSON.parse(savedStudents) : initialStudents;
    });
    const [editingStudent, setEditingStudent] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        localStorage.setItem('students', JSON.stringify(students));
    }, [students]);

    const getNextId = () => {
        if (students.length === 0) return 1;
        const maxId = students.reduce((max, sv) => (sv.id > max ? sv.id : max), 0);
        return maxId + 1;
    };

    const handleSaveStudent = (formData) => {
        if (editingStudent) {
            setStudents(students.map(sv =>
                sv.id === editingStudent.id ? { ...formData, id: sv.id } : sv
            ));
            setEditingStudent(null);
        } else {
            const newStudent = { ...formData, id: getNextId() };
            setStudents([...students, newStudent]);
        }
    };

    const handleEditStudent = (student) => {
        setEditingStudent(student);
    };

    const handleDeleteStudent = (id) => {
        if (window.confirm('Bạn có chắc muốn xóa sinh viên này?')) {
            setStudents(students.filter(sv => sv.id !== id));
        }
    };
    
    const handleLogout = () => {
        setIsLoggedIn(false);
        localStorage.removeItem('isAuthenticated');
        navigate('/login');
    };

    return (
        <div className="list-sv-page">
            <div className="header-actions">
                <h1>📚 Quản lý SV</h1>
                <button onClick={handleLogout} className="btn-logout">Đăng xuất</button>
            </div>
            
            <div className="main-content">
                <SVForm 
                    currentStudent={editingStudent} 
                    onSave={handleSaveStudent} 
                    onCancelEdit={() => setEditingStudent(null)}
                />
                
                <hr />
                
                <SVTable 
                    students={students} 
                    onEdit={handleEditStudent} 
                    onDelete={handleDeleteStudent} 
                />
            </div>
        </div>
    );
}

export default ListSV;