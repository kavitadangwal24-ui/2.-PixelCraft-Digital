import { Link } from "react-router-dom";
import { ArrowRight, LoaderCircle } from "lucide-react";

const Button = ({
  children,
  to,
  onClick,
  type = "button",
  variant = "primary",
  icon = false,
  loading = false,
  disabled = false,
  className = "",
}) => {
  const buttonClass = `custom-button ${variant} ${className}`;

  const content = (
    <>
      {loading ? (
        <LoaderCircle className="button-loader" size={18} />
      ) : (
        children
      )}

      {icon && !loading && <ArrowRight size={18} />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={buttonClass}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={buttonClass}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {content}
    </button>
  );
};

export default Button;
