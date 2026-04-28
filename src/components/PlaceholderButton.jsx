export default function PlaceholderButton({ label, message, variant = 'button-ghost' }) {
  return (
    <button className={variant} onClick={() => window.alert(message)}>
      {label}
    </button>
  );
}
