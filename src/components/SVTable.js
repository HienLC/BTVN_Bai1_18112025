import React from 'react';

function SVTable({ students, onEdit, onDelete }) {
    return (
        <div className="sv-table-container">
            <h3>Danh sách Sinh viên</h3>
            <table>
                <thead>
                    <tr>
                        <th>Tên</th>
                        <th>Lớp</th>
                        <th>Năm sinh</th>
                        <th>Giới tính</th>
                        <th>Môn học</th>
                        <th>Cập nhật</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((sv) => (
                        <tr key={sv.id}>
                            <td>{sv.tenSV}</td>
                            <td>{sv.lop}</td>
                            <td>{sv.namSinh}</td>
                            <td>{sv.gioiTinh}</td>
                            <td>{sv.monHoc.join(', ')}</td>
                            <td className="actions">
                                <button onClick={() => onEdit(sv)} className="btn-edit">
                                    Sửa
                                </button>
                                <button onClick={() => onDelete(sv.id)} className="btn-delete">
                                    Xóa
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default SVTable;