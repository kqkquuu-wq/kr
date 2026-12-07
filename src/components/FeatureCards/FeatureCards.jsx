import styles from './FeatureCards.module.css';

const items = [
  { num: '01', title: 'Идея' },
  { num: '02', title: 'Подход' },
  { num: '03', title: 'Результат' },
];

export default function FeatureCards() {
  return (
    <div className={styles.grid}>
      {items.map((item) => (
        <div key={item.num} className={styles.card}>
          <span className={styles.num}>{item.num}</span>
          <span className={styles.title}>{item.title}</span>
        </div>
      ))}
    </div>
  );
}