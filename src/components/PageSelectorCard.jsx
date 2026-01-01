import React, { useState } from "react";
import Button from "./Button";
import PageRow from "./PageRow";
import styles from "./PageSelectorCard.module.css";

const INITIAL_PAGES = [
  { id: 1, name: "Page 1", checked: false },
  { id: 2, name: "Page 2", checked: false },
  { id: 3, name: "Page 3", checked: false },
  { id: 4, name: "Page 4", checked: false },
];

const PageSelectorCard = () => {
  const [pages, setPages] = useState(INITIAL_PAGES);

  const allChecked = pages.length > 0 && pages.every((p) => p.checked);

  const handleToggleAll = (checked) => {
    setPages(pages.map((p) => ({ ...p, checked })));
  };

  const handleTogglePage = (id, checked) => {
    setPages(pages.map((p) => (p.id === id ? { ...p, checked } : p)));
  };

  const handleDone = () => {
    const selected = pages.filter((p) => p.checked).map((p) => p.name);
    console.log("Selected pages:", selected);
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <PageRow
          label="All pages"
          checked={allChecked}
          onChange={handleToggleAll}
        />
      </div>

      <div className={styles.divider} />

      <div className={styles.list}>
        {pages.map((page) => (
          <PageRow
            key={page.id}
            label={page.name}
            checked={page.checked}
            onChange={(checked) => handleTogglePage(page.id, checked)}
          />
        ))}
      </div>

      <div className={styles.divider} />

      <div className={styles.footer}>
        <Button label="Done" onClick={handleDone} />
      </div>
    </div>
  );
};

export default PageSelectorCard;
