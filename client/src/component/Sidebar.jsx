
function Sidebar({ activeSection, setActiveSection }) {
    const menuItems = [
        { id: 'students', name: 'Students', icon: '🎓' },
        { id: 'parents', name: 'Parents', icon: '👨‍👩‍👧' },
        { id: 'faculty', name: 'Faculty', icon: '👩‍🏫' },
        { id: 'employees', name: 'Employees', icon: '👥' }
    ];

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <h2>SMS</h2>
                <p>School Management</p>
            </div>

            <div className="sidebar-menu">
                <h4>MAIN MENU</h4>

                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        className={`sidebar-item ${
                            activeSection === item.id ? 'active' : ''
                        }`}
                        onClick={() => setActiveSection(item.id)}
                    >
                        <span>{item.icon}</span>
                        {item.name}
                    </button>
                ))}
            </div>

            <div className="sidebar-footer">
                <p>School Admin Panel</p>
            </div>
        </div>
    );
}

export default Sidebar;
