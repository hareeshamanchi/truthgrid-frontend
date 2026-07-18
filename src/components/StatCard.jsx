import styles from "./StatCard.module.css";

export default function StatCard({
  title,
  value,
  icon,
}) {
  return (
    <div className={styles.card}>

      <div className={styles.left}>

        <span className={styles.title}>
          {title}
        </span>

        <h2 className={styles.value}>
          {value}
        </h2>

      </div>

      <div className={styles.iconContainer}>
        {icon}
      </div>

    </div>
  );
}