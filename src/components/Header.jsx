import { Link, useLocation } from 'react-router-dom'
import styles from '../styles/components/Header.module.css'

function Header() {
    const { pathname } = useLocation()

    return (
        <header className={styles.header}>
            <Link to="/" className={styles.marca}>Todo List</Link>
            <nav className={styles.nav} aria-label='Navegação principal'>
                <Link to="/" className={styles.link}>Início</Link>
                <Link to="/sobre" className={styles.link}>Sobre</Link>
                {pathname !== '/login' && (
                    <Link to="/login" className={styles.link}>Login</Link>
                )}
            </nav>
        </header>
    )
}

export { Header }