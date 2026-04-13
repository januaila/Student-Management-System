import React, { useState, useEffect, useCallback } from 'react';
import StudentForm from './components/StudentForm';
import {
  getAllStudents, addStudent, updateStudent,
  deleteStudent, searchStudents,
} from './services/studentService';

export default function App() {
  const [students, setStudents]     = useState([]);
  const [loading, setLoading]       = useState(false);
  const [showForm, setShowForm]     = useState(false);
  const [editStudent, setEditStudent] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast]           = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    try {
      const res = searchQuery.trim()
        ? await searchStudents(searchQuery)
        : await getAllStudents();
      setStudents(res.data);
    } catch {
      showToast('Failed to load students', 'error');
    } finally {
      setLoading(false);
    }
  }, [searchQuery]);

  useEffect(() => {
    const timer = setTimeout(fetchStudents, 300);
    return () => clearTimeout(timer);
  }, [fetchStudents]);

  const handleSave = async (formData) => {
    try {
      if (editStudent) {
        await updateStudent(editStudent.id, formData);
        showToast('Student updated successfully');
      } else {
        await addStudent(formData);
        showToast('Student added successfully');
      }
      setShowForm(false);
      setEditStudent(null);
      fetchStudents();
    } catch (err) {
      const msg = err.response?.data?.error || 'Something went wrong';
      showToast(msg, 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteStudent(id);
      showToast('Student deleted');
      setDeleteConfirm(null);
      fetchStudents();
    } catch {
      showToast('Failed to delete student', 'error');
    }
  };

  const openEdit = (student) => {
    setEditStudent(student);
    setShowForm(true);
  };

  const openAdd = () => {
    setEditStudent(null);
    setShowForm(true);
  };

  return (
    <div style={s.page}>
      {/* Header */}
      <div style={s.header}>
        <div>
          <h1 style={s.title}>Student Records</h1>
          <p style={s.subtitle}>Manage student information</p>
        </div>
        <button style={s.addBtn} onClick={openAdd}>+ Add Student</button>
      </div>

      {/* Stats */}
      <div style={s.statsRow}>
        <div style={s.stat}><span style={s.statVal}>{students.length}</span><span style={s.statLbl}>Total Students</span></div>
        <div style={s.stat}><span style={s.statVal}>{[...new Set(students.map(s => s.course))].length}</span><span style={s.statLbl}>Courses</span></div>
        <div style={s.stat}><span style={s.statVal}>{students.filter(s => s.year === 1).length}</span><span style={s.statLbl}>First Year</span></div>
        <div style={s.stat}><span style={s.statVal}>{students.filter(s => s.year >= 3).length}</span><span style={s.statLbl}>Senior Students</span></div>
      </div>

      {/* Search */}
      <div style={s.toolbar}>
        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          style={s.search}
        />
        <span style={s.count}>{students.length} record{students.length !== 1 ? 's' : ''}</span>
      </div>

      {/* Table */}
      <div style={s.tableWrap}>
        {loading ? (
          <div style={s.loading}>Loading...</div>
        ) : students.length === 0 ? (
          <div style={s.empty}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>🎓</div>
            <div>No students found. Click "Add Student" to get started.</div>
          </div>
        ) : (
          <table style={s.table}>
            <thead>
              <tr>
                {['ID', 'Name', 'Email', 'Phone', 'Course', 'Year', 'Actions'].map(h => (
                  <th key={h} style={s.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.map((st, i) => (
                <tr key={st.id} style={{ background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                  <td style={s.td}><span style={s.idBadge}>#{st.id}</span></td>
                  <td style={s.td}><strong style={{ color: '#1a1a2e' }}>{st.firstName} {st.lastName}</strong></td>
                  <td style={{ ...s.td, color: '#185FA5' }}>{st.email}</td>
                  <td style={s.td}>{st.phone}</td>
                  <td style={s.td}><span style={s.courseBadge}>{st.course}</span></td>
                  <td style={s.td}><span style={s.yearBadge}>Year {st.year}</span></td>
                  <td style={s.td}>
                    <button style={s.editBtn} onClick={() => openEdit(st)}>Edit</button>
                    <button style={s.delBtn} onClick={() => setDeleteConfirm(st)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Add/Edit Form Modal */}
      {showForm && (
        <StudentForm
          student={editStudent}
          onSave={handleSave}
          onCancel={() => { setShowForm(false); setEditStudent(null); }}
        />
      )}

      {/* Delete Confirmation */}
      {deleteConfirm && (
        <div style={s.overlay}>
          <div style={s.confirmBox}>
            <h3 style={{ marginBottom: 8, fontSize: 16 }}>Delete Student?</h3>
            <p style={{ color: '#666', fontSize: 14, marginBottom: 20 }}>
              Are you sure you want to delete <strong>{deleteConfirm.firstName} {deleteConfirm.lastName}</strong>? This cannot be undone.
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button style={s.cancelBtn} onClick={() => setDeleteConfirm(null)}>Cancel</button>
              <button style={s.confirmDelBtn} onClick={() => handleDelete(deleteConfirm.id)}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div style={{ ...s.toast, background: toast.type === 'error' ? '#A32D2D' : '#0F6E56' }}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}

const s = {
  page: { fontFamily: 'Inter, system-ui, sans-serif', maxWidth: 1100, margin: '0 auto', padding: '24px 20px', color: '#1a1a2e' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 },
  title: { fontSize: 24, fontWeight: 700, margin: 0 },
  subtitle: { fontSize: 13, color: '#888', margin: '4px 0 0' },
  addBtn: { padding: '10px 22px', background: '#185FA5', color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: 'pointer' },
  statsRow: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20 },
  stat: { background: '#f5f7fa', borderRadius: 10, padding: '14px 16px', display: 'flex', flexDirection: 'column' },
  statVal: { fontSize: 22, fontWeight: 700, color: '#185FA5' },
  statLbl: { fontSize: 11, color: '#888', marginTop: 2 },
  toolbar: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 },
  search: { flex: 1, padding: '9px 14px', border: '1px solid #ddd', borderRadius: 8, fontSize: 14, outline: 'none' },
  count: { fontSize: 13, color: '#888', whiteSpace: 'nowrap' },
  tableWrap: { borderRadius: 12, border: '1px solid #e8e8e8', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { padding: '11px 14px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#666', background: '#f5f7fa', borderBottom: '1px solid #e8e8e8' },
  td: { padding: '11px 14px', fontSize: 13, borderBottom: '1px solid #f0f0f0', verticalAlign: 'middle' },
  idBadge: { fontSize: 11, color: '#999', fontFamily: 'monospace' },
  courseBadge: { background: '#E6F1FB', color: '#0C447C', fontSize: 11, padding: '2px 8px', borderRadius: 20, fontWeight: 500 },
  yearBadge: { background: '#EAF3DE', color: '#27500A', fontSize: 11, padding: '2px 8px', borderRadius: 20, fontWeight: 500 },
  editBtn: { padding: '4px 12px', fontSize: 12, background: '#f0f4ff', color: '#185FA5', border: '1px solid #b5d4f4', borderRadius: 6, cursor: 'pointer', marginRight: 6 },
  delBtn: { padding: '4px 12px', fontSize: 12, background: '#fff0f0', color: '#A32D2D', border: '1px solid #f7c1c1', borderRadius: 6, cursor: 'pointer' },
  loading: { padding: 48, textAlign: 'center', color: '#888' },
  empty: { padding: 48, textAlign: 'center', color: '#aaa', fontSize: 14 },
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 },
  confirmBox: { background: '#fff', borderRadius: 12, padding: '24px 28px', width: 'min(380px, 90vw)', boxShadow: '0 8px 32px rgba(0,0,0,0.12)' },
  cancelBtn: { padding: '8px 18px', borderRadius: 8, border: '1px solid #ddd', background: '#f5f5f5', cursor: 'pointer', fontSize: 13 },
  confirmDelBtn: { padding: '8px 18px', borderRadius: 8, border: 'none', background: '#A32D2D', color: '#fff', cursor: 'pointer', fontSize: 13, fontWeight: 500 },
  toast: { position: 'fixed', bottom: 24, right: 24, color: '#fff', padding: '10px 18px', borderRadius: 8, fontSize: 13, fontWeight: 500, zIndex: 200 },
};
