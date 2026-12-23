
function Sidebar({
    activeSection,
    setActiveSection,
    role,
    profile,
    onProfileClick,
    onLogout
}) {
    const allMenuItems = [
        { id: 'dashboard', name: 'Dashboard', icon: '🏠' },
        { id: 'students', name: 'Students', icon: '🎓' },
        { id: 'parents', name: 'Parents', icon: '👨‍👩‍👧' },
        { id: 'faculty', name: 'Faculty', icon: '👩‍🏫' },
        { id: 'employees', name: 'Employees', icon: '👥' }
    ];

    const menuItems = role === 'admin'
        ? allMenuItems
        : allMenuItems.filter(item => item.id === 'dashboard');

    const API_URL = (
        import.meta.env.VITE_API_URL || 'http://localhost:3000'
    ).replace(/\/$/, '');

    const imageUrl = profile?.profilePicture
        ? `${API_URL}/uploads/${profile.profilePicture}`
        : '';

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="logo-icon">🏫</div>
                <div>
                    <h2>EduManage</h2>
                    <p>School Management System</p>
                </div>
            </div>

            <div className="sidebar-menu">
                <p className="menu-heading">MENU</p>

                {menuItems.map(item => (
                    <button
                        key={item.id}
                        className={`sidebar-item ${
                            activeSection === item.id ? 'active' : ''
                        }`}
                        onClick={() => setActiveSection(item.id)}
                    >
                        <span className="menu-icon">{item.icon}</span>
                        <span>{item.name}</span>
                        <span className="menu-arrow">›</span>
                    </button>
                ))}
            </div>

            <div className="sidebar-footer">
                <button
                    type="button"
                    onClick={onProfileClick}
                    className="sidebar-profile"
                >
                    {imageUrl ? (
                        <img
                            src={imageUrl}
                            alt="Profile"
                            className="sidebar-profile-image"
                        />
                    ) : (
                        <div className="sidebar-profile-fallback">
                            {profile?.name?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                    )}

                    <div className="sidebar-profile-info">
                        <strong>{profile?.name || 'User'}</strong>
                        <small>{profile?.role || 'Admin'}</small>
                    </div>

                    <span className="profile-arrow">›</span>
                </button>

                <button
                    type="button"
                    className="sidebar-logout"
                    onClick={onLogout}
                >
                    ↪ Logout
                </button>

                <p className="sidebar-footer-text">Manage your school</p>
            </div>
        </aside>
    );
}

export default Sidebar;
