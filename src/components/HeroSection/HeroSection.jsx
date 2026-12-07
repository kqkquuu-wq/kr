import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <span className={styles.badge}>ОТКРОЙТЕ БОЛЬШЕ</span>
        <h1 className={styles.title}>
          Место, где идеи<br />становятся реальностью
        </h1>
        <p className={styles.subtitle}>
          Исследуйте возможности, находите вдохновение и выбирайте то,
          что подходит именно вам.
        </p>
        <button className={styles.button}>Изучить</button>
      </div>

      <div className={styles.graphic}>
        <div className={styles.circle1}></div>
        <div className={styles.circle2}></div>
        <div className={styles.circle3}></div>
      </div>
    </section>
  );
}