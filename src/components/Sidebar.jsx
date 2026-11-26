import { BarChart3, CheckSquare, Home, LogOut } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from '../styles/components/Sidebar.module.css'

const ROTAS = [
  { rota: '/dashboard', rotulo: 'Painel', Icon: Home },
  { rota: '/tasks', rotulo: 'Tarefas', Icon: CheckSquare },
  { rota: '/analytics', rotulo: 'Analytics', Icon: BarChart3 }
]

export function Sidebar() {
  const { logout } = useAuth()

  function aoSair() {
    logout()
  }

  return (
    <nav className={styles.nav} aria-label="Navegação principal">
      <Link to="/" className={styles.marca}>
        ToDo List
      </Link>
      <ul className={styles.lista}>
        {ROTAS.map(({ rota, rotulo, Icon }) => (
          <li key={rota}>
            <NavLink
              to={rota}
              className={({ isActive }) =>
                isActive ? `${styles.item} ${styles.ativo}` : styles.item
              }
            >
              <Icon size={20} aria-hidden="true" />
              <span className={styles.itemRotulo}>{rotulo}</span>
            </NavLink>
          </li>
        ))}
        <li>
          <button type="button" onClick={aoSair} className={styles.item}>
            <LogOut size={20} aria-hidden="true" />
            <span className={styles.itemRotulo}>Sair</span>
          </button>
        </li>
      </ul>
    </nav>
  )
}