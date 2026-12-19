
import { useEffect, useState } from 'react';
import API from '../api/axios';

function Employee() {
    const [employees, setEmployees] = useState([]);

    const [employeeName, setEmployeeName] = useState('');
    const [employeeId, setEmployeeId] = useState('');
    const [email, setEmail] = useState('');
    const [salary, setSalary] = useState('');
    const [department, setDepartment] = useState('');

    const [editId, setEditId] = useState(null);

    // READ: Fetch Employees
    const fetchEmployees = async () => {
        try {
            const response = await API.get('/employees');
            setEmployees(response.data.data);
        } catch (error) {
            console.log('Error fetching employees:', error);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    // CREATE and UPDATE
    const handleSubmit = async (e) => {
        e.preventDefault();

        const employeeData = {
            employeeName,
            employeeId,
            email,
            salary: Number(salary),
            department
        };

        try {
            if (editId) {
                await API.put(`/employees/${editId}`, employeeData);
                alert('Employee updated successfully!');
            } else {
                await API.post('/employees', employeeData);
                alert('Employee added successfully!');
            }

            clearForm();
            fetchEmployees();

        } catch (error) {
            console.log('Employee operation error:', error);
            alert('Operation failed!');
        }
    };

    // Load Employee Details for Editing
    const handleEdit = (employee) => {
        setEditId(employee._id);
        setEmployeeName(employee.employeeName);
        setEmployeeId(employee.employeeId);
        setEmail(employee.email);
        setSalary(employee.salary);
        setDepartment(employee.department || '');
    };

    // DELETE
    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this employee?')) {
            return;
        }

        try {
            await API.delete(`/employees/${id}`);
            alert('Employee deleted successfully!');
            fetchEmployees();
        } catch (error) {
            console.log('Delete error:', error);
            alert('Unable to delete employee!');
        }
    };

    // Clear Form
    const clearForm = () => {
        setEmployeeName('');
        setEmployeeId('');
        setEmail('');
        setSalary('');
        setDepartment('');
        setEditId(null);
    };

    return (
        <div>
            <h2>Employee Management</h2>

            <h3>{editId ? 'Edit Employee' : 'Add Employee'}</h3>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Employee Name"
                    value={employeeName}
                    onChange={(e) => setEmployeeName(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Employee ID"
                    value={employeeId}
                    onChange={(e) => setEmployeeId(e.target.value)}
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
                    type="number"
                    placeholder="Salary"
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Department"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                />

                <button type="submit">
                    {editId ? 'Update Employee' : 'Add Employee'}
                </button>

                {editId && (
                    <button type="button" onClick={clearForm}>
                        Cancel
                    </button>
                )}
            </form>

            <h3>Employee List</h3>

            {employees.length === 0 ? (
                <p>No employees found.</p>
            ) : (
                employees.map((employee) => (
                    <div key={employee._id}>
                        <p>Name: {employee.employeeName}</p>
                        <p>Employee ID: {employee.employeeId}</p>
                        <p>Email: {employee.email}</p>
                        <p>Salary: {employee.salary}</p>
                        <p>Department: {employee.department}</p>

                        <button onClick={() => handleEdit(employee)}>
                            Edit
                        </button>

                        <button onClick={() => handleDelete(employee._id)}>
                            Delete
                        </button>

                        <hr />
                    </div>
                ))
            )}
        </div>
    );
}

export default Employee;
