function Button({ label, value, setState, className = "nav-link" }) {
  return (
    <button className={className} onClick={() => setState(value)}>
      {label}
    </button>
  );
}

export default Button;
