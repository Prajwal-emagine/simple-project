import './App.css'

function Navbar({ onSignOut }) {
  return (
    <nav className="app-navbar" aria-label="Main navigation">
      <span className="home-label">Home</span>
      <div className="navbar-actions">
        <button type="button">Create</button>
        <button type="button">Update</button>
        <button type="button">Delete</button>
      </div>
      <form className="navbar-search" role="search" onSubmit={(event) => event.preventDefault()}>
        <input type="search" aria-label="Search" placeholder="Search..." />
        <button type="submit">Search</button>
      </form>
      <button className="signout-button" type="button" onClick={onSignOut}>
        Sign out
      </button>
    </nav>
  )
}

export default Navbar
