function Navigation({ setPage }) {
  const go = (e, page) => {
    e.preventDefault(); // don't jump to the #anchor
    setPage(page);
  };

  return (
    <nav>
      <ul className="m-0 flex list-none items-center justify-center gap-2 p-0">
        <li><a className="nav-link" href="#home" onClick={(e) => go(e, "home")}>Home</a></li>
        <li><a className="nav-link" href="#services">Services</a></li>
        <li><a className="nav-link" href="#student" onClick={(e) => go(e, "students")}>Student</a></li>
        <li><a className="nav-link" href="#survey" onClick={(e) => go(e, "survey")}>Survey</a></li>
        <li><a className="nav-link" href="#lightbulb" onClick={(e) => go(e, "lightbulb")}>Lightbulb</a></li>
        <li><a className="nav-link" href="#contact">Contact</a></li>
      </ul>
    </nav>
  )
}

export default Navigation
