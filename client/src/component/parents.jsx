
import { useEffect, useState } from 'react';
import API from '../api/axios';

function Parent() {
    const [parents, setParents] = useState([]);

    const [parentName, setParentName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [occupation, setOccupation] = useState('');
    const [address, setAddress] = useState('');

    const [editId, setEditId] = useState(null);

    // READ: Fetch Parents
    const fetchParents = async () => {
        try {
            const response = await API.get('/parents');
            setParents(response.data.data);
        } catch (error) {
            console.log('Error fetching parents:', error);
        }
    };

    useEffect(() => {
        fetchParents();
    }, []);

    // CREATE and UPDATE
    const handleSubmit = async (e) => {
        e.preventDefault();

        const parentData = {
            parentName,
            phone,
            email,
            occupation,
            address
        };

        try {
            if (editId) {
                await API.put(`/parents/${editId}`, parentData);
                alert('Parent updated successfully!');
            } else {
                await API.post('/parents', parentData);
                alert('Parent added successfully!');
            }

            clearForm();
            fetchParents();

        } catch (error) {
            console.log('Parent operation error:', error);
            alert('Operation failed!');
        }
    };

    // Load Parent Details for Editing
    const handleEdit = (parent) => {
        setEditId(parent._id);
        setParentName(parent.parentName);
        setPhone(parent.phone);
        setEmail(parent.email || '');
        setOccupation(parent.occupation || '');
        setAddress(parent.address || '');
    };

    // DELETE
    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this parent?')) {
            return;
        }

        try {
            await API.delete(`/parents/${id}`);
            alert('Parent deleted successfully!');
            fetchParents();
        } catch (error) {
            console.log('Delete error:', error);
            alert('Unable to delete parent!');
        }
    };

    // Clear Form
    const clearForm = () => {
        setParentName('');
        setPhone('');
        setEmail('');
        setOccupation('');
        setAddress('');
        setEditId(null);
    };

    return (
        <div>
            <h2>Parent Management</h2>

            <h3>{editId ? 'Edit Parent' : 'Add Parent'}</h3>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Parent Name"
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    required
                />

                <input
                    type="tel"
                    placeholder="Phone Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Occupation"
                    value={occupation}
                    onChange={(e) => setOccupation(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                />

                <button type="submit">
                    {editId ? 'Update Parent' : 'Add Parent'}
                </button>

                {editId && (
                    <button type="button" onClick={clearForm}>
                        Cancel
                    </button>
                )}
            </form>

            <h3>Parent List</h3>

            {parents.length === 0 ? (
                <p>No parents found.</p>
            ) : (
                parents.map((parent) => (
                    <div key={parent._id}>
                        <p>Name: {parent.parentName}</p>
                        <p>Phone: {parent.phone}</p>
                        <p>Email: {parent.email}</p>
                        <p>Occupation: {parent.occupation}</p>
                        <p>Address: {parent.address}</p>

                        <button onClick={() => handleEdit(parent)}>
                            Edit
                        </button>

                        <button onClick={() => handleDelete(parent._id)}>
                            Delete
                        </button>

                        <hr />
                    </div>
                ))
            )}
        </div>
    );
}

export default Parent;
