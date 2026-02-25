import { memo, useLayoutEffect, useRef, useState } from "react";
import styles from "./Card.module.css";

function Card({
  title,
  description,
  image,
  isSelected,
  isSpinning,
  onClick,
  mode,
}) {
  const cardRef = useRef(null);
  const [isNarrow, setIsNarrow] = useState(false);

  useLayoutEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const update = () => {
      const w = el.getBoundingClientRect().width;
      setIsNarrow(w < 280);
    };

    update();

    const ro = new ResizeObserver(() => update());
    ro.observe(el);

    return () => ro.disconnect();
  }, []);

  const outerClass = [
    styles.card,
    mode === "dark" ? styles.dark : styles.light,
    isSelected ? styles.selected : "",
    isNarrow ? styles.narrow : "",
  ]
    .filter(Boolean)
    .join(" ");

  const innerClass = [styles.inner, isSpinning ? styles.spin : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <article
      ref={cardRef}
      className={outerClass}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onClick();
      }}
    >
      <div className={innerClass}>
        {image ? <img className={styles.img} src={image} alt={title} /> : null}
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.desc}>{description}</p>
      </div>
    </article>
  );
}

export default memo(Card);