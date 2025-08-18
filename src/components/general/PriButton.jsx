import classes from "./PriButton.module.css";

function PriButton({ children, className, onClick, type = "button" }) {
  return (
    <button
      type={type}
      className={`${classes.main} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default PriButton;
