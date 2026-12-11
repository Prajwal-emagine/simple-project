import { useState } from 'react'
import Navbar from './Navbar.jsx'
import './App.css'

const emptyEmployee = { name: '', age: '', email: '' }

function LoginPage() {
  const [mode, setMode] = useState('signin')
  const [isHome, setIsHome] = useState(false)
  const [employees, setEmployees] = useState([])
  const [nextEmployeeId, setNextEmployeeId] = useState(1)
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null)
  const [formMode, setFormMode] = useState(null)
  const [employeeForm, setEmployeeForm] = useState(emptyEmployee)
  const [searchValue, setSearchValue] = useState('')

  const selectedEmployee = employees.find((employee) => employee.id === selectedEmployeeId)
  const normalizedSearch = searchValue.trim().toLowerCase()
  const visibleEmployees = employees.filter((employee) =>
    [employee.name, employee.email, employee.age].some((value) =>
      String(value).toLowerCase().includes(normalizedSearch),
    ),
  )

  const openCreateForm = () => {
    setEmployeeForm(emptyEmployee)
    setFormMode('create')
  }

  const openUpdateForm = () => {
    if (!selectedEmployee) return
    setEmployeeForm({
      name: selectedEmployee.name,
      age: selectedEmployee.age,
      email: selectedEmployee.email,
    })
    setFormMode('update')
  }

  const deleteSelectedEmployee = () => {
    if (!selectedEmployee) return
    setEmployees((currentEmployees) =>
      currentEmployees.filter((employee) => employee.id !== selectedEmployee.id),
    )
    setSelectedEmployeeId(null)
  }

  const saveEmployee = (event) => {
    event.preventDefault()

    if (formMode === 'create') {
      setEmployees((currentEmployees) => [
        ...currentEmployees,
        { ...employeeForm, id: nextEmployeeId },
      ])
      setNextEmployeeId((currentId) => currentId + 1)
    } else if (formMode === 'update' && selectedEmployee) {
      setEmployees((currentEmployees) =>
        currentEmployees.map((employee) =>
          employee.id === selectedEmployee.id
            ? { ...employee, ...employeeForm }
            : employee,
        ),
      )
    }

    setFormMode(null)
    setSelectedEmployeeId(null)
  }

  if (isHome) {
    return (
      <main className="home-page">
        <Navbar
          onCreate={openCreateForm}
          onUpdate={openUpdateForm}
          onDelete={deleteSelectedEmployee}
          canModify={Boolean(selectedEmployee)}
          searchValue={searchValue}
          onSearchChange={(value) => {
            setSearchValue(value)
            setSelectedEmployeeId(null)
          }}
          onSignOut={() => setIsHome(false)}
        />

        <section className="employee-section">
          <header className="employee-heading">
            <div>
              <p className="welcome-label">EMPLOYEE MANAGEMENT</p>
              <h1>Employees</h1>
              <p>Manage your employee details in one place.</p>
            </div>
            <span className="employee-count">{employees.length} total</span>
          </header>

          <div className="employee-table-wrap">
            <table className="employee-table">
              <thead>
                <tr>
                  <th scope="col"><span className="visually-hidden">Select employee</span></th>
                  <th scope="col">Name</th>
                  <th scope="col">Age</th>
                  <th scope="col">Email</th>
                </tr>
              </thead>
              <tbody>
                {visibleEmployees.map((employee) => (
                  <tr
                    key={employee.id}
                    className={selectedEmployeeId === employee.id ? 'selected-row' : ''}
                  >
                    <td>
                      <input
                        type="radio"
                        name="selectedEmployee"
                        aria-label={`Select ${employee.name}`}
                        checked={selectedEmployeeId === employee.id}
                        onChange={() => setSelectedEmployeeId(employee.id)}
                      />
                    </td>
                    <td>{employee.name}</td>
                    <td>{employee.age}</td>
                    <td>{employee.email}</td>
                  </tr>
                ))}
                {visibleEmployees.length === 0 && (
                  <tr>
                    <td className="empty-table" colSpan="4">
                      {employees.length === 0
                        ? 'No employees yet. Select Create to add one.'
                        : 'No employees match your search.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {formMode && (
          <div className="employee-modal-backdrop">
            <section
              className="employee-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="employee-form-title"
            >
              <header className="employee-modal-heading">
                <div>
                  <p className="welcome-label">EMPLOYEE DETAILS</p>
                  <h2 id="employee-form-title">
                    {formMode === 'create' ? 'Add employee' : 'Update employee'}
                  </h2>
                </div>
                <button
                  type="button"
                  className="modal-close"
                  aria-label="Close form"
                  onClick={() => setFormMode(null)}
                >
                  ×
                </button>
              </header>
              <form className="employee-form" onSubmit={saveEmployee}>
                <label>
                  <span>Name</span>
                  <input
                    type="text"
                    value={employeeForm.name}
                    onChange={(event) =>
                      setEmployeeForm((current) => ({ ...current, name: event.target.value }))
                    }
                    placeholder="Employee name"
                    required
                  />
                </label>
                <label>
                  <span>Age</span>
                  <input
                    type="number"
                    min="1"
                    max="120"
                    value={employeeForm.age}
                    onChange={(event) =>
                      setEmployeeForm((current) => ({ ...current, age: event.target.value }))
                    }
                    placeholder="Age"
                    required
                  />
                </label>
                <label>
                  <span>Email</span>
                  <input
                    type="email"
                    value={employeeForm.email}
                    onChange={(event) =>
                      setEmployeeForm((current) => ({ ...current, email: event.target.value }))
                    }
                    placeholder="employee@example.com"
                    required
                  />
                </label>
                <div className="employee-form-actions">
                  <button type="button" className="cancel-button" onClick={() => setFormMode(null)}>
                    Cancel
                  </button>
                  <button type="submit" className="submit-button">
                    {formMode === 'create' ? 'Add employee' : 'Save changes'}
                  </button>
                </div>
              </form>
            </section>
          </div>
        )}
      </main>
    )
  }

  const isRegister = mode === 'register'

  return (
    <main className="auth-page">
      <section className="auth-popup" aria-labelledby="auth-title">
        <div className="auth-tabs" role="tablist" aria-label="Account options">
          <button
            type="button"
            role="tab"
            aria-selected={!isRegister}
            className={!isRegister ? 'selected' : ''}
            onClick={() => setMode('signin')}
          >
            Sign in
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isRegister}
            className={isRegister ? 'selected' : ''}
            onClick={() => setMode('register')}
          >
            Register
          </button>
        </div>

        <header className="auth-heading">
          <h1 id="auth-title">{isRegister ? 'Create your account' : 'Welcome back'}</h1>
          <p>{isRegister ? 'A few details and you’re all set.' : 'Sign in to continue.'}</p>
        </header>

        <form
          className="auth-form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            setIsHome(true)
          }}
        >
          {isRegister && (
            <label>
              <span>Name</span>
              <input type="text" name="name" placeholder="Your name" autoComplete="name" />
            </label>
          )}
          <label>
            <span>Email</span>
            <input type="email" name="email" placeholder="you@example.com" autoComplete="email" />
          </label>
          <label>
            <span>Password</span>
            <input
              type="password"
              name="password"
              placeholder="At least 8 characters"
              autoComplete={isRegister ? 'new-password' : 'current-password'}
            />
          </label>
          {!isRegister && (
            <div className="form-options">
              <label className="remember-option">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <button type="button" className="forgot-button">Forgot password?</button>
            </div>
          )}
          <button className="submit-button" type="submit">
            {isRegister ? 'Create account' : 'Sign in'}
            <span aria-hidden="true">→</span>
          </button>
        </form>

        <p className="switch-mode">
          {isRegister ? 'Already have an account?' : 'New here?'}
          <button type="button" onClick={() => setMode(isRegister ? 'signin' : 'register')}>
            {isRegister ? 'Sign in' : 'Create an account'}
          </button>
        </p>
      </section>
    </main>
  )
}

export default LoginPage
