import React from "react";
import Checkbox from "./Checkbox";
import styles from "./PageRow.module.css";

const PageRow = ({ label, checked, onChange }) => {
  return (
    <div className={styles.row} onClick={() => onChange(!checked)}>
      <div className={styles.labelContainer}>
        <span className={styles.labelText}>{label}</span>
      </div>
      <div onClick={(e) => e.stopPropagation()}>
        <Checkbox checked={checked} onChange={onChange} />
      </div>
    </div>
  );
};

export default PageRow;
