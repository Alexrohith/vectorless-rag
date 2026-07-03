export default function GlassButton({ children, onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`glass glass-hover px-4 py-2 rounded-xl text-sm ${className}`}
    >
      {children}
    </button>
  );
}