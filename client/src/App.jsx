
import { useState } from 'react';

import Sidebar from './component/Sidebar';
import Student from './component/student';
import Parent from './component/parents';
import Faculty from './component/faculty';
import Employee from './component/employee';

import './App.css';

function App() {
    const [activeSection, setActiveSection] = useState('students');

    const renderSection = () => {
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
                return <Student />;
        }
    };

    return (
        <div className="app-container">

            <Sidebar
                activeSection={activeSection}
                setActiveSection={setActiveSection}
            />

            <main className="main-content">
                <header className="main-header">
                    <h1>School Management System</h1>
                    <p>Manage your school information</p>
                </header>

                <div className="content-area">
                    {renderSection()}
                </div>
            </main>

        </div>
    );
}

export default App;
