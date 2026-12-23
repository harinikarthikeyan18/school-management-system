
import { useState } from 'react';
import API from '../api/axios';

function Register({ onRegistered }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('student');

    const [profilePicture, setProfilePicture] = useState(null);
    const [preview, setPreview] = useState('');

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        const allowedTypes = [
            'image/jpeg',
            'image/png',
            'image/webp'
        ];

        if (!allowedTypes.includes(file.type)) {
            setError('Select a JPG, PNG or WEBP image');
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setError('Image must be below 2 MB');
            return;
        }

        setError('');
        setProfilePicture(file);
        setPreview(URL.createObjectURL(file));
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        if (!profilePicture) {
            setError('Please select a profile picture');
            return;
        }

        setError('');
        setLoading(true);

        try {
            const formData = new FormData();

            formData.append('name', name);
            formData.append('email', email);
            formData.append('password', password);
            formData.append('role', role);
            formData.append('profilePicture', profilePicture);

            await API.post(
                '/auth/users/register',
                formData
            );

            alert('Registration successful! Please login.');

            onRegistered();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Registration failed'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">

                <h1>EduManage</h1>
                <p>School Management System</p>

                <h2>Create Account</h2>
                <p>Register your account to continue.</p>

                <form onSubmit={handleRegister}>

                    <label>Profile Picture</label>

                    <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleImageChange}
                        required
                    />

                    {preview && (
                        <img
                            src={preview}
                            alt="Profile Preview"
                            style={{
                                width: '100px',
                                height: '100px',
                                objectFit: 'cover',
                                borderRadius: '50%',
                                margin: '12px 0'
                            }}
                        />
                    )}

                    <label>Full Name</label>

                    <input
                        type="text"
                        placeholder="Enter your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <label>Email Address</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        placeholder="Minimum 8 characters"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        minLength={8}
                        required
                    />

                    <label>Account Type</label>

                    <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        required
                    >
                        <option value="student">Student</option>
                        <option value="parent">Parent</option>
                        <option value="faculty">Faculty</option>
                        <option value="employee">Employee</option>
                    </select>

                    {error && (
                        <p className="login-error">{error}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? 'Registering...' : 'Register'}
                    </button>

                </form>
            </div>
        </div>
    );
}

export default Register;
