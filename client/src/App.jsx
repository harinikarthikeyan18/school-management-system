
import { useEffect, useState } from 'react';

import Register from './component/register';
import Sidebar from './component/Sidebar';
import Student from './component/student';
import Parent from './component/parents';
import Faculty from './component/faculty';
import Employee from './component/employee';
import Login from './component/login';

import API from './api/axios';
import './App.css';

const API_URL = (
    import.meta.env.VITE_API_URL || 'http://localhost:3000'
).replace(/\/$/, '');


// ================= DASHBOARD =================

function Dashboard({ setActiveSection, isAdmin, user }) {

    const [counts, setCounts] = useState({
        students: 0,
        parents: 0,
        faculty: 0,
        employees: 0
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        if (!isAdmin) {
            setLoading(false);
            return;
        }

        const fetchCounts = async () => {
            try {

                const [students, parents, faculty, employees] =
                    await Promise.all([
                        API.get('/students'),
                        API.get('/parents'),
                        API.get('/faculty'),
                        API.get('/employees')
                    ]);

                setCounts({
                    students: students.data.data.length,
                    parents: parents.data.data.length,
                    faculty: faculty.data.data.length,
                    employees: employees.data.data.length
                });

            } catch (error) {
                console.error('Dashboard data error:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCounts();

    }, [isAdmin]);


    // Same four cards for every logged-in account

    const cards = [
        {
            title: 'Total Students',
            count: counts.students,
            icon: '🎓',
            color: 'blue',
            section: 'students'
        },
        {
            title: 'Total Parents',
            count: counts.parents,
            icon: '👨‍👩‍👧',
            color: 'pink',
            section: 'parents'
        },
        {
            title: 'Total Faculty',
            count: counts.faculty,
            icon: '👩‍🏫',
            color: 'purple',
            section: 'faculty'
        },
        {
            title: 'Total Employees',
            count: counts.employees,
            icon: '👥',
            color: 'orange',
            section: 'employees'
        }
    ];


    return (

        <div className="dashboard">

            {/* Welcome Banner */}

            <section className="welcome-section">

                <div>

                    <span className="welcome-tag">
                        SCHOOL ADMINISTRATION
                    </span>

                    <h2>
                        Welcome to Your Dashboard! 👋
                    </h2>

                    <p>
                        Here's what's happening in your school today.
                    </p>

                </div>

                <div className="welcome-illustration">
                    🏫
                </div>

            </section>


            {/* Overview Heading */}

            <div className="section-heading">

                <div>
                    <h2>Overview</h2>

                    <p>
                        Your school's information at a glance
                    </p>
                </div>

            </div>


            {/* Dashboard Summary Cards */}

            <div className="stats-grid">

                {cards.map((card) => (

                    <button
                        type="button"
                        className={`stat-card ${card.color}`}
                        key={card.section}
                        disabled={!isAdmin}
                        onClick={() => {
                            if (isAdmin) {
                                setActiveSection(card.section);
                            }
                        }}
                    >

                        <div className="stat-top">

                            <div className="stat-icon">
                                {card.icon}
                            </div>

                            <span className="stat-arrow">
                                ↗
                            </span>

                        </div>

                        <h3>
                            {isAdmin
                                ? loading
                                    ? '...'
                                    : card.count
                                : '—'}
                        </h3>

                        <p>{card.title}</p>

                        {isAdmin && (
                            <span className="stat-link">
                                View details →
                            </span>
                        )}

                    </button>

                ))}

            </div>


            {/* Quick Access */}

            <section className="quick-section">

                <h2>Quick Access</h2>

                <p>
                    {isAdmin
                        ? 'Manage your school records easily.'
                        : 'Welcome to your EduManage school dashboard.'}
                </p>

                {isAdmin && (

                    <div className="quick-grid">

                        {cards.map((card) => (

                            <button
                                type="button"
                                key={card.section}
                                className="quick-card"
                                onClick={() =>
                                    setActiveSection(card.section)
                                }
                            >

                                <span>{card.icon}</span>

                                <div>

                                    <strong>
                                        {card.title.replace('Total ', '')}
                                    </strong>

                                    <small>
                                        Manage records
                                    </small>

                                </div>

                                <span className="quick-arrow">
                                    →
                                </span>

                            </button>

                        ))}

                    </div>

                )}

            </section>

        </div>

    );
}



// ================= USER PROFILE =================

function UserProfile({ user }) {

    const imageUrl = user?.profilePicture
        ? `${API_URL}/uploads/${user.profilePicture}`
        : '';

    return (

        <div className="dashboard">

            <section className="welcome-section">

                <div>

                    <span className="welcome-tag">
                        ACCOUNT INFORMATION
                    </span>

                    <h2>My Profile</h2>

                    <p>
                        View your EduManage account details.
                    </p>

                </div>

                <div className="welcome-illustration">
                    👤
                </div>

            </section>


            <div className="user-profile-card">

                <div className="profile-details">

                    {imageUrl ? (

                        <img
                            src={imageUrl}
                            alt="Profile"
                            className="profile-large-image"
                        />

                    ) : (

                        <div className="profile-large-fallback">
                            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                        </div>

                    )}

                    <h2>
                        {user?.name || 'User'}
                    </h2>

                    <p className="profile-role">
                        {user?.role || 'Admin'}
                    </p>

                </div>


                <div className="profile-information">

                    <div className="profile-info-row">
                        <span>Full Name</span>
                        <strong>
                            {user?.name || 'Not available'}
                        </strong>
                    </div>

                    <div className="profile-info-row">
                        <span>Email Address</span>
                        <strong>
                            {user?.email || 'Not available'}
                        </strong>
                    </div>

                    <div className="profile-info-row">
                        <span>Account Type</span>
                        <strong>
                            {user?.role || 'Admin'}
                        </strong>
                    </div>

                </div>

            </div>

        </div>

    );
}



// ================= MAIN APP =================

function App() {

    const [showRegister, setShowRegister] = useState(false);

    const [activeSection, setActiveSection] =
        useState('dashboard');


    // Restore normal user login

    const [user, setUser] = useState(() => {

        try {

            const savedUser = localStorage.getItem('userData');

            return localStorage.getItem('userToken') && savedUser
                ? JSON.parse(savedUser)
                : null;

        } catch {
            return null;
        }

    });


    // Restore admin login

    const [admin, setAdmin] = useState(() => {

        try {

            const token = localStorage.getItem('adminToken');

            const savedAdmin = localStorage.getItem('adminData');

            if (!token) return null;

            return savedAdmin
                ? JSON.parse(savedAdmin)
                : {
                    name: 'Administrator',
                    role: 'admin'
                };

        } catch {

            return {
                name: 'Administrator',
                role: 'admin'
            };

        }

    });


    // Handle login

    const handleLogin = (profile, accountType) => {

        if (accountType === 'admin') {

            setAdmin({
                ...profile,
                role: 'admin'
            });

            localStorage.setItem(
                'adminData',
                JSON.stringify({
                    ...profile,
                    role: 'admin'
                })
            );

        } else {

            setUser(profile);

            localStorage.setItem(
                'userData',
                JSON.stringify(profile)
            );

        }

        setActiveSection('dashboard');

    };


    // Admin logout

    const handleLogout = () => {

        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminData');

        setAdmin(null);
        setActiveSection('dashboard');

    };


    // Normal user logout

    const handleUserLogout = () => {

        localStorage.removeItem('userToken');
        localStorage.removeItem('userData');

        setUser(null);
        setActiveSection('dashboard');

    };


    // Current logged-in profile

    const currentProfile = admin || user;

    const isAdmin = !!admin;


    // Render selected page

    const renderSection = () => {

        // Profile page

        if (activeSection === 'profile') {

            return (
                <UserProfile user={currentProfile} />
            );

        }


        // Common dashboard for all users

        if (activeSection === 'dashboard') {

            return (
                <Dashboard
                    setActiveSection={setActiveSection}
                    isAdmin={isAdmin}
                    user={currentProfile}
                />
            );

        }


        // Normal users cannot access admin management pages

        if (!isAdmin) {

            return (
                <Dashboard
                    setActiveSection={setActiveSection}
                    isAdmin={false}
                    user={currentProfile}
                />
            );

        }


        // Admin management pages

        switch (activeSection) {

            case 'students':
                return <Student />;

            case 'parents':
                return <Parent />;

            case 'faculty':
                return <Faculty />;

            case 'employees':
                return <Employee />;

            default:

                return (
                    <Dashboard
                        setActiveSection={setActiveSection}
                        isAdmin={true}
                        user={currentProfile}
                    />
                );

        }

    };


    // Header titles

    const pageTitles = {

        dashboard: 'Dashboard Overview',
        students: 'Student Management',
        parents: 'Parent Management',
        faculty: 'Faculty Management',
        employees: 'Employee Management',
        profile: 'My Profile'

    };


    // Login and registration screen

    if (!admin && !user) {

        if (showRegister) {

            return (
                <Register
                    onRegistered={() => setShowRegister(false)}
                />
            );

        }

        return (
            <Login
                onLogin={handleLogin}
                onShowRegister={() => setShowRegister(true)}
            />
        );

    }


    // Main EduManage application

    return (

        <div className="app-container">

            <Sidebar
                activeSection={activeSection}
                setActiveSection={setActiveSection}
                role={isAdmin ? 'admin' : currentProfile?.role}
                profile={currentProfile}
                onProfileClick={() => {
                    setActiveSection('profile');
                }}
                onLogout={isAdmin ? handleLogout : handleUserLogout}
            />


            <main className="main-content">

                <header className="main-header">

                    <div className="header-label">
                        SCHOOL MANAGEMENT
                    </div>

                    <h1>
                        {pageTitles[activeSection] || 'Dashboard'}
                    </h1>

                </header>


                <div className="content-area">
                    {renderSection()}
                </div>

            </main>

        </div>

    );

}

export default App;
