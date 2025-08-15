import React from 'react'
import { Link } from 'react-router-dom'
import styles from './Header.module.css'

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  const handleLinkClick = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        <nav className={styles.navigation}>
          <ul className={styles.navListLeft}>
            <li>
              <Link to="/" onClick={handleLinkClick}>
                Главная
              </Link>
            </li>
            <li>
              <Link to="/about" onClick={handleLinkClick}>
                Ассортимент растений
              </Link>
            </li>
          </ul>

          <div className={styles.logoContainerCentered}>
            <Link to="/" className={styles.logo}>
              <img src="/images/store-logo.png" alt="Магазин растений" />
            </Link>
          </div>

          <ul className={styles.navListRight}>
            <li>
              <Link to="/services" onClick={handleLinkClick}>
                Услуги
              </Link>
            </li>
            <li>
              <Link to="/gallerey" onClick={handleLinkClick}>
                Фотогаллерея
              </Link>
            </li>
            <li>
              <Link to="/contacts" onClick={handleLinkClick}>
                Контакты
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
