import Navigation from './Navigation'

function Header({ setPage }) {
  return (
    <header>
      <h1>My React App</h1>
      <Navigation setPage={setPage} />
    </header>
  )
}

export default Header
