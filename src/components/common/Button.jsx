const Button = ({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  disabled = false,
  onClick,
  className = "",
  ...props
}) => {
  const baseClass = `btn-${variant}`;
  const sizeClass = size === "lg" ? "btn-lg" : "";

  return (
    <button
      type={type}
      className={`${baseClass} ${sizeClass} ${className}`}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
