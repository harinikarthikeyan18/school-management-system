
import { useEffect, useState } from 'react';
import API from '../api/axios';

function Student() {
    const [students, setStudents] = useState([]);
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [email, setEmail] = useState('');
    const [editId, setEditId] = useState(null);

    const fetchStudents = async () => {
        try {
            const response = await API.get('/students');
            setStudents(response.data.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = {
            name,
            age: Number(age),
            email
        };

        try {
            if (editId) {
                await API.put(`/students/${editId}`, data);
                alert('Student updated successfully!');
            } else {
                await API.post('/students', data);
                alert('Student added successfully!');
            }

            clearForm();
            fetchStudents();
        } catch (error) {
            console.log(error);
            alert('Operation failed!');
        }
    };

    const handleEdit = (student) => {
        setEditId(student._id);
        setName(student.name);
        setAge(student.age);
        setEmail(student.email);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this student?')) return;

        try {
            await API.delete(`/students/${id}`);
            fetchStudents();
        } catch (error) {
            console.log(error);
            alert('Delete failed!');
        }
    };

    const clearForm = () => {
        setName('');
        setAge('');
        setEmail('');
        setEditId(null);
    };

    return (
        <div>
            <h2>Student Management</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Student Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <button type="submit">
                    {editId ? 'Update Student' : 'Add Student'}
                </button>

                {editId && (
                    <button type="button" onClick={clearForm}>
                        Cancel
                    </button>
                )}
            </form>

            <h3>Student List</h3>

            {students.map((student) => (
                <div key={student._id}>
                    <p>Name: {student.name}</p>
                    <p>Age: {student.age}</p>
                    <p>Email: {student.email}</p>

                    <button onClick={() => handleEdit(student)}>
                        Edit
                    </button>

                    <button onClick={() => handleDelete(student._id)}>
                        Delete
                    </button>

                    <hr />
                </div>
            ))}
        </div>
    );
}

export default Student;
