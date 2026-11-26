import {Link} from "react-router-dom"
import styles from '../styles/components/LandingFooter.module.css'
 
function LandingFooter(){
    return(
        <footer className={styles.footer}>
        <span className={styles.marca}>Todo List</span>
        <nav className={styles.nav}>
        <Link to="/" className={styles.link}>
            Inicio
        </Link>
        <Link to="/sobre" className={styles.link}>
            Sobre
        </Link>
        <Link to="/tasks" className={styles.link}>
            Minhas tarefas
        </Link>
        </nav>
        <p className={styles.copyright}>
            Desenvolvido por Kennedy Khaynã - Projeto de estudo Senac Tec
        </p>
        </footer>
    )
} export {LandingFooter}
 