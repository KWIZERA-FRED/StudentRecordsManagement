
const API_URL = `${import.meta.env.VITE_API_URL || "http://127.0.0.1:5000"}/api`;

export async function getStudents() {
  const response = await fetch(`${API_URL}/students`);

  if (!response.ok) {
    throw new Error("Failed to load students");
  }

  return response.json();
}

export async function createStudent(student) {
  const response = await fetch(`${API_URL}/students`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to create student");
  }

  return data;
}

export async function updateStudent(id, student) {
  const response = await fetch(`${API_URL}/students/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to update student");
  }

  return data;
}

export async function deleteStudent(id) {
  const response = await fetch(`${API_URL}/students/${id}`, {
    method: "DELETE",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to delete student");
  }

  return data;
}
