import React, { useState, useEffect } from 'react';

const initialFormState = {
    tenSV: '',
    namSinh: '',
    gioiTinh: 'Nam',
    monHoc: [],
    lop: 'A',
};

function SVForm({ currentStudent, onSave, onCancelEdit }) {
    const [formData, setFormData] = useState(initialFormState);

    useEffect(() => {
        if (currentStudent) {
            setFormData({
                tenSV: currentStudent.tenSV,
                namSinh: currentStudent.namSinh,
                gioiTinh: currentStudent.gioiTinh,
                monHoc: currentStudent.monHoc,
                lop: currentStudent.lop
            });
        } else {
            setFormData(initialFormState);
        }
    }, [currentStudent]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        if (type === 'checkbox') {
            setFormData(prev => {
                const newMonHoc = checked
                    ? [...prev.monHoc, value]
                    : prev.monHoc.filter(m => m !== value);
                return { ...prev, monHoc: newMonHoc };
            });
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
        setFormData(initialFormState);
    };

    return (
        <div className="sv-form-container">
            <h3>{currentStudent ? 'Cập nhật Sinh viên' : 'Thêm Sinh viên'}</h3>
            <form onSubmit={handleSubmit} className="sv-form">
                <div className="form-group">
                    <label>Tên SV:</label>
                    <input
                        type="text"
                        name="tenSV"
                        value={formData.tenSV}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Năm sinh:</label>
                    <input
                        type="text"
                        name="namSinh"
                        placeholder="dd/mm/yyyy"
                        value={formData.namSinh}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Giới tính:</label>
                    <div className="radio-group">
                        <input
                            type="radio"
                            name="gioiTinh"
                            value="Nam"
                            checked={formData.gioiTinh === 'Nam'}
                            onChange={handleChange}
                        /> Nam
                        <input
                            type="radio"
                            name="gioiTinh"
                            value="Nu"
                            checked={formData.gioiTinh === 'Nu'}
                            onChange={handleChange}
                        /> Nữ
                    </div>
                </div>

                <div className="form-group">
                    <label>Môn học:</label>
                    <div className="checkbox-group">
                        {['Toan', 'Ly', 'Hoa'].map(mon => (
                            <label key={mon}>
                                <input
                                    type="checkbox"
                                    name="monHoc"
                                    value={mon}
                                    checked={formData.monHoc.includes(mon)}
                                    onChange={handleChange}
                                /> {mon}
                            </label>
                        ))}
                    </div>
                </div>
                
                <div className="form-group">
                    <label>Lớp:</label>
                    <select name="lop" value={formData.lop} onChange={handleChange}>
                        {['A', 'B', 'C', 'D'].map(lop => (
                            <option key={lop} value={lop}>{lop}</option>
                        ))}
                    </select>
                </div>
                
                <div className="form-actions">
                    <button type="submit" className="btn-primary">
                        {currentStudent ? 'Lưu Cập nhật' : 'Thêm Sinh viên'}
                    </button>
                    {currentStudent && (
                        <button type="button" onClick={onCancelEdit} className="btn-secondary">
                            Hủy
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}

export default SVForm;