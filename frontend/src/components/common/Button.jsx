export default function Button({
  children,
  variant = "",
  type = "button",
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      className={`btn ${variant} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}