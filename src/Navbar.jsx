import './App.css'

function Navbar({
  onCreate,
  onUpdate,
  onDelete,
  canModify,
  searchValue,
  onSearchChange,
  onSignOut,
}) {
  return (
    <nav className="app-navbar" aria-label="Main navigation">
      <span className="home-label">Home</span>
      <div className="navbar-actions">
        <button type="button" onClick={onCreate}>Create</button>
        <button type="button" onClick={onUpdate} disabled={!canModify}>Update</button>
        <button type="button" onClick={onDelete} disabled={!canModify}>Delete</button>
      </div>
      <form className="navbar-search" role="search" onSubmit={(event) => event.preventDefault()}>
        <input
          type="search"
          aria-label="Search employees"
          placeholder="Search employees..."
          value={searchValue}
          onChange={(event) => onSearchChange(event.target.value)}
        />
        <button type="submit">Search</button>
      </form>
      <button className="signout-button" type="button" onClick={onSignOut}>
        Sign out
      </button>
    </nav>
  )
}

export default Navbar
