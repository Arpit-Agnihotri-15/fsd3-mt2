export default function Navbar({ pages, page, onChange }) {
  return (
    <nav aria-label="Main navigation">
      {pages.map(name => (
        <button key={name} type="button" aria-current={name === page ? 'page' : undefined}
          onClick={() => onChange(name)}>{name}</button>
      ))}
    </nav>
  );
}
