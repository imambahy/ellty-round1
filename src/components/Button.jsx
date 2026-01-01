import React from "react";
import styles from "./Button.module.css";

const Button = ({ label = "Done", onClick, disabled = false }) => {
  return (
    <button className={styles.button} onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
};

export default Button;
