
import React, { useState, useEffect } from "react";

import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "./api";

export default function App() {

  // DATABASE DATA
  const [students, setStudents] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    studentId: "",
    name: "",
    email: "",
    course: "",
    year: "Year 1",
    status: "Active",
  };

  const [form, setForm] = useState(emptyForm);

  // FETCH STUDENTS FROM FLASK DATABASE
  const loadStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getStudents();

      setStudents(data);

    } catch (err) {
      setError(err.message || "Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  // DASHBOARD STATISTICS
  const total = students.length;

  const active = students.filter(
    s => s.status === "Active"
  ).length;

  const inactive = students.filter(
    s => s.status === "Inactive"
  ).length;

  const courses = new Set(
    students.map(s => s.course)
  ).size;

  // SEARCH STUDENTS
  const filteredStudents = students.filter(s =>
    [s.name, s.email, s.studentId, s.course]
      .some(value =>
        (value || "").toLowerCase().includes(
          search.toLowerCase()
        )
      )
  );

  // OPEN ADD FORM
  const handleAdd = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setShowForm(true);
  };

  // OPEN EDIT FORM
  const handleEdit = (student) => {
    setEditingId(student.id);
    setForm({ ...student });
    setShowForm(true);
  };

  // CREATE OR UPDATE STUDENT IN DATABASE
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      if (editingId !== null) {
        await updateStudent(editingId, form);
      } else {
        await createStudent(form);
      }

      await loadStudents();

      setShowForm(false);
      setForm({ ...emptyForm });
      setEditingId(null);

    } catch (err) {
      alert(err.message || "Operation failed");
    } finally {
      setSaving(false);
    }
  };

  // DELETE STUDENT FROM DATABASE
  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this student?"
      )
    ) {
      return;
    }

    try {
      setError("");

      await deleteStudent(id);

      await loadStudents();

    } catch (err) {
      alert(err.message || "Failed to delete student");
    }
  };

  // STYLING
  const styles = {
    page: {
      minHeight: "100vh",
      background: "#f4f6fb",
      padding: "30px",
      fontFamily: "Arial, sans-serif",
      color: "#1e293b",
    },

    card: {
      background: "white",
      padding: "22px",
      borderRadius: "12px",
      boxShadow: "0 2px 10px #0000000a",
    },

    input: {
      width: "100%",
      padding: "11px",
      border: "1px solid #dbe1ea",
      borderRadius: "7px",
      marginTop: "6px",
      boxSizing: "border-box",
      fontSize: "14px",
    },

    button: {
      background: "#2563eb",
      color: "white",
      border: "none",
      padding: "11px 17px",
      borderRadius: "7px",
      cursor: "pointer",
      fontWeight: "bold",
    },
  };

  return (
    <div style={styles.page}>

      <div style={{
        maxWidth: "1200px",
        margin: "auto"
      }}>

        {/* HEADER */}

        <header style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
          marginBottom: "30px"
        }}>

          <div>
            <h1 style={{ margin: 0, fontSize: "28px" }}>
              Student Management
            </h1>

            <p style={{ color: "#64748b" }}>
              Manage your student records and information
            </p>
          </div>

          <button
            style={styles.button}
            onClick={handleAdd}
          >
            + Add Student
          </button>

        </header>


        {/* ERROR MESSAGE */}

        {error && (
          <div style={{
            background: "#fee2e2",
            color: "#b91c1c",
            padding: "12px",
            borderRadius: "7px",
            marginBottom: "20px"
          }}>
            {error}

            <button
              onClick={loadStudents}
              style={{
                marginLeft: "12px",
                cursor: "pointer"
              }}
            >
              Retry
            </button>
          </div>
        )}


        {/* STATISTICS */}

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
          gap: "18px",
          marginBottom: "25px"
        }}>

          {[
            ["Total Students", total, "#2563eb"],
            ["Active Students", active, "#16a34a"],
            ["Inactive Students", inactive, "#dc2626"],
            ["Total Courses", courses, "#9333ea"]
          ].map(([label, value, color]) => (

            <div key={label} style={styles.card}>

              <p style={{ color: "#64748b", margin: 0 }}>
                {label}
              </p>

              <h2 style={{
                fontSize: "30px",
                margin: "12px 0 0",
                color
              }}>
                {loading ? "..." : value}
              </h2>

            </div>
          ))}

        </div>


        {/* STUDENT TABLE */}

        <div style={styles.card}>

          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "15px",
            flexWrap: "wrap",
            marginBottom: "20px"
          }}>

            <h2 style={{ margin: 0 }}>
              Student Records
            </h2>

            <input
              style={{
                ...styles.input,
                maxWidth: "300px"
              }}
              placeholder="Search students..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

          </div>


          <div style={{ overflowX: "auto" }}>

            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "left",
              minWidth: "750px"
            }}>

              <thead>

                <tr style={{ background: "#f8fafc" }}>

                  {[
                    "Student ID",
                    "Name",
                    "Email",
                    "Course",
                    "Year",
                    "Status",
                    "Actions"
                  ].map(header => (

                    <th key={header} style={{
                      padding: "14px",
                      color: "#64748b",
                      fontSize: "13px"
                    }}>
                      {header}
                    </th>

                  ))}

                </tr>

              </thead>


              <tbody>

                {loading ? (

                  <tr>
                    <td colSpan="7" style={{
                      padding: "30px",
                      textAlign: "center"
                    }}>
                      Loading students from database...
                    </td>
                  </tr>

                ) : filteredStudents.map(student => (

                  <tr
                    key={student.id}
                    style={{
                      borderTop: "1px solid #eee"
                    }}
                  >

                    <td style={{ padding: "14px" }}>
                      {student.studentId}
                    </td>

                    <td style={{
                      padding: "14px",
                      fontWeight: "bold"
                    }}>
                      {student.name}
                    </td>

                    <td style={{ padding: "14px" }}>
                      {student.email}
                    </td>

                    <td style={{ padding: "14px" }}>
                      {student.course}
                    </td>

                    <td style={{ padding: "14px" }}>
                      {student.year}
                    </td>

                    <td style={{ padding: "14px" }}>

                      <span style={{
                        background:
                          student.status === "Active"
                            ? "#dcfce7"
                            : "#fee2e2",

                        color:
                          student.status === "Active"
                            ? "#15803d"
                            : "#b91c1c",

                        padding: "5px 10px",
                        borderRadius: "20px",
                        fontSize: "12px"
                      }}>
                        {student.status}
                      </span>

                    </td>


                    <td style={{ padding: "14px" }}>

                      <button
                        onClick={() => handleEdit(student)}
                        style={{
                          border: "none",
                          background: "#dbeafe",
                          color: "#1d4ed8",
                          padding: "7px 10px",
                          borderRadius: "5px",
                          cursor: "pointer",
                          marginRight: "6px"
                        }}
                      >
                        Edit
                      </button>


                      <button
                        onClick={() => handleDelete(student.id)}
                        style={{
                          border: "none",
                          background: "#fee2e2",
                          color: "#dc2626",
                          padding: "7px 10px",
                          borderRadius: "5px",
                          cursor: "pointer"
                        }}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))}


                {!loading && filteredStudents.length === 0 && (

                  <tr>
                    <td colSpan="7" style={{
                      padding: "30px",
                      textAlign: "center",
                      color: "#64748b"
                    }}>
                      {search
                        ? "No matching students found."
                        : "No students registered in the database yet."
                      }
                    </td>
                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </div>


        {/* ADD / EDIT MODAL */}

        {showForm && (

          <div style={{
            position: "fixed",
            inset: 0,
            background: "#0008",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "15px",
            zIndex: 10
          }}>

            <div style={{
              background: "white",
              padding: "25px",
              borderRadius: "12px",
              width: "100%",
              maxWidth: "480px",
              maxHeight: "90vh",
              overflowY: "auto"
            }}>

              <h2>
                {editingId !== null
                  ? "Update Student"
                  : "Add New Student"
                }
              </h2>


              <form onSubmit={handleSubmit}>

                {[
                  ["studentId", "Student ID", "ST004"],
                  ["name", "Full Name", "Enter full name"],
                  ["email", "Email Address", "example@gmail.com"],
                  ["course", "Course", "Enter course"]
                ].map(([key, label, placeholder]) => (

                  <div key={key} style={{
                    marginBottom: "14px"
                  }}>

                    <label style={{
                      fontWeight: "bold",
                      fontSize: "14px"
                    }}>
                      {label}
                    </label>

                    <input
                      required
                      type={
                        key === "email" ? "email" : "text"
                      }
                      placeholder={placeholder}
                      value={form[key]}
                      onChange={e => setForm({
                        ...form,
                        [key]: e.target.value
                      })}
                      style={styles.input}
                    />

                  </div>

                ))}


                <div style={{ marginBottom: "14px" }}>

                  <label>Academic Year</label>

                  <select
                    value={form.year}
                    onChange={e => setForm({
                      ...form,
                      year: e.target.value
                    })}
                    style={styles.input}
                  >

                    <option>Year 1</option>
                    <option>Year 2</option>
                    <option>Year 3</option>
                    <option>Year 4</option>

                  </select>

                </div>


                <div style={{ marginBottom: "20px" }}>

                  <label>Status</label>

                  <select
                    value={form.status}
                    onChange={e => setForm({
                      ...form,
                      status: e.target.value
                    })}
                    style={styles.input}
                  >

                    <option>Active</option>
                    <option>Inactive</option>

                  </select>

                </div>


                <div style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "10px"
                }}>

                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    disabled={saving}
                    style={{
                      padding: "11px 17px",
                      border: "1px solid #ddd",
                      borderRadius: "7px",
                      background: "white",
                      cursor: "pointer"
                    }}
                  >
                    Cancel
                  </button>


                  <button
                    type="submit"
                    disabled={saving}
                    style={{
                      ...styles.button,
                      opacity: saving ? 0.6 : 1
                    }}
                  >
                    {saving
                      ? "Saving..."
                      : editingId !== null
                        ? "Update Student"
                        : "Save Student"
                    }
                  </button>

                </div>

              </form>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}
