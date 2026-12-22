import Button from './Button';

const pages = [
  { label: "Home", value: "home" },
  { label: "Student", value: "students" },
  { label: "Survey", value: "survey" },
  { label: "Lightbulb", value: "lightbulb" },
  { label: "Contact", value: "contact" },
];

function Navigation({ setPage }) {
  return (
    <nav>
      <ul className="m-0 flex list-none items-center justify-center gap-2 p-0">
        {pages.map(({ label, value }) => (
          <li key={value}>
            <Button label={label} value={value} setState={setPage} />
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;
