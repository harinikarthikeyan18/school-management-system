
import { useState } from 'react';
import API from '../api/axios';

function Login({ onLogin, onShowRegister }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [accountType, setAccountType] = useState('user');

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        setError('');
        setLoading(true);

        try {
            const endpoint =
                accountType === 'admin'
                    ? '/auth/login'
                    : '/auth/users/login';

            const response = await API.post(endpoint, {
                email,
                password
            });

            if (accountType === 'admin') {
                localStorage.setItem(
                    'adminToken',
                    response.data.token
                );

                onLogin(response.data.admin, 'admin');

            } else {
                localStorage.setItem(
                    'userToken',
                    response.data.token
                );

                localStorage.setItem(
                    'userData',
                    JSON.stringify(response.data.user)
                );

                onLogin(response.data.user, 'user');
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Login failed. Please try again.'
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

                <h2>Welcome Back!</h2>
                <p>Please login to continue.</p>

                <form onSubmit={handleLogin}>

                    <label>Login As</label>

                    <select
                        value={accountType}
                        onChange={(e) => setAccountType(e.target.value)}
                    >
                        <option value="user">Normal User</option>
                        <option value="admin">Admin</option>
                    </select>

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
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {error && (
                        <p className="login-error">{error}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? 'Logging in...' : 'Login'}
                    </button>

                </form>

                <div className="register-link">
                    <p>
                        Don't have an account?
                        <button
                            type="button"
                            onClick={onShowRegister}
                        >
                            Create Account
                        </button>
                    </p>
                </div>

            </div>
        </div>
    );
}

export default Login;
