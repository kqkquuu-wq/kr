import { NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';

const links = [
  { to: '/overview', label: 'Обзор' },
  { to: '/products', label: 'Продукты' },
  { to: '/technologies', label: 'Технологии' },
  { to: '/partners', label: 'Партнёры' },
  { to: '/blog', label: 'Блог' },
  { to: '/contact', label: 'Связь' },
];

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>PULSE</div>
      <ul className={styles.links}>
        {links.map(({ to, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.active}` : styles.link
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
      <button className={styles.cta}>Записаться</button>
    </nav>
  );
}