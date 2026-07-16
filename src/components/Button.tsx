import React from "react";

interface Props {
  children: string;
  color?: "primary" | "secondary" | "success" | "warning" | "danger";
  onClick: () => void;
}
interface AlertProps {
  children: React.ReactNode;
  onClose?: () => void;
  color?: "primary" | "secondary" | "success" | "warning" | "danger";
  dismissible?: boolean;
  fade?: boolean;
}

// Alert component
const Alert = ({
  children,
  color = "primary",
  dismissible = false,
  fade = false,
  onClose,
}: AlertProps) => {
  // State to manage visibility of the alert
  const [visible] = React.useState(true);
  if (!visible) return null;

  return (
    <div
      className={`alert alert-${color} ${dismissible ? "alert-dismissible" : ""} ${fade ? "fade show" : ""}`}
    >
      {children}
      <button
        type="button"
        className="btn-close"
        aria-label="Close"
        onClick={onClose}
      />
    </div>
  );
};
// click me button component
const Button = ({ children, onClick, color = "primary" }: Props) => {
  return (
    <button className={`btn btn-${color}`} onClick={onClick}>
      {children}
    </button>
  );
};
export { Alert, Button };
