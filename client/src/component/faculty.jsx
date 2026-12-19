
import { useEffect, useState } from 'react';
import API from '../api/axios';

function Faculty() {
    const [faculty, setFaculty] = useState([]);

    const [facultyName, setFacultyName] = useState('');
    const [facultyId, setFacultyId] = useState('');
    const [email, setEmail] = useState('');
    const [subject, setSubject] = useState('');
    const [experience, setExperience] = useState('');
    const [department, setDepartment] = useState('');

    const [editId, setEditId] = useState(null);

    // READ: Fetch Faculty
    const fetchFaculty = async () => {
        try {
            const response = await API.get('/faculty');
            setFaculty(response.data.data);
        } catch (error) {
            console.log('Error fetching faculty:', error);
        }
    };

    useEffect(() => {
        fetchFaculty();
    }, []);

    // CREATE and UPDATE
    const handleSubmit = async (e) => {
        e.preventDefault();

        const facultyData = {
            facultyName,
            facultyId,
            email,
            subject,
            experience: Number(experience),
            department
        };

        try {
            if (editId) {
                await API.put(`/faculty/${editId}`, facultyData);
                alert('Faculty updated successfully!');
            } else {
                await API.post('/faculty', facultyData);
                alert('Faculty added successfully!');
            }

            clearForm();
            fetchFaculty();

        } catch (error) {
            console.log('Faculty operation error:', error);
            alert('Operation failed!');
        }
    };

    // Load Faculty Details for Editing
    const handleEdit = (member) => {
        setEditId(member._id);
        setFacultyName(member.facultyName);
        setFacultyId(member.facultyId);
        setEmail(member.email);
        setSubject(member.subject);
        setExperience(member.experience ?? '');
        setDepartment(member.department || '');
    };

    // DELETE
    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this faculty?')) {
            return;
        }

        try {
            await API.delete(`/faculty/${id}`);
            alert('Faculty deleted successfully!');
            fetchFaculty();
        } catch (error) {
            console.log('Delete error:', error);
            alert('Unable to delete faculty!');
        }
    };

    // Clear Form
    const clearForm = () => {
        setFacultyName('');
        setFacultyId('');
        setEmail('');
        setSubject('');
        setExperience('');
        setDepartment('');
        setEditId(null);
    };

    return (
        <div>
            <h2>Faculty Management</h2>

            <h3>{editId ? 'Edit Faculty' : 'Add Faculty'}</h3>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Faculty Name"
                    value={facultyName}
                    onChange={(e) => setFacultyName(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Faculty ID"
                    value={facultyId}
                    onChange={(e) => setFacultyId(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Experience (years)"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Department"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                />

                <button type="submit">
                    {editId ? 'Update Faculty' : 'Add Faculty'}
                </button>

                {editId && (
                    <button type="button" onClick={clearForm}>
                        Cancel
                    </button>
                )}
            </form>

            <h3>Faculty List</h3>

            {faculty.length === 0 ? (
                <p>No faculty found.</p>
            ) : (
                faculty.map((member) => (
                    <div key={member._id}>
                        <p>Name: {member.facultyName}</p>
                        <p>Faculty ID: {member.facultyId}</p>
                        <p>Email: {member.email}</p>
                        <p>Subject: {member.subject}</p>
                        <p>Experience: {member.experience} years</p>
                        <p>Department: {member.department}</p>

                        <button onClick={() => handleEdit(member)}>
                            Edit
                        </button>

                        <button onClick={() => handleDelete(member._id)}>
                            Delete
                        </button>

                        <hr />
                    </div>
                ))
            )}
        </div>
    );
}

export default Faculty;
