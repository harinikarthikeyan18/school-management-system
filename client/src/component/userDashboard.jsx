
function UserDashboard({ user, onLogout }) {
    const imageUrl = user.profilePicture
        ? `http://localhost:3000/uploads/${user.profilePicture}`
        : '';

    return (
        <div
            style={{
                minHeight: '100vh',
                background: '#f5f7fb',
                padding: '40px',
                fontFamily: 'Arial, sans-serif'
            }}
        >
            <div
                style={{
                    maxWidth: '800px',
                    margin: 'auto',
                    background: 'white',
                    padding: '35px',
                    borderRadius: '16px'
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}
                >
                    <h2>EduManage</h2>

                    <button onClick={onLogout}>
                        Logout
                    </button>
                </div>

                <hr />

                <div style={{ textAlign: 'center', padding: '35px' }}>

                    {imageUrl ? (
                        <img
                            src={imageUrl}
                            alt="My Profile"
                            style={{
                                width: '130px',
                                height: '130px',
                                borderRadius: '50%',
                                objectFit: 'cover'
                            }}
                        />
                    ) : (
                        <div
                            style={{
                                width: '130px',
                                height: '130px',
                                borderRadius: '50%',
                                background: '#e8f0ff',
                                display: 'grid',
                                placeItems: 'center',
                                margin: 'auto',
                                fontSize: '45px'
                            }}
                        >
                            {user.name?.charAt(0).toUpperCase()}
                        </div>
                    )}

                    <h2>Welcome, {user.name}!</h2>

                    <p>Email: {user.email}</p>

                    <p>
                        Account Type: {user.role}
                    </p>

                    <p>Welcome to your EduManage account.</p>

                </div>
            </div>
        </div>
    );
}

export default UserDashboard;
