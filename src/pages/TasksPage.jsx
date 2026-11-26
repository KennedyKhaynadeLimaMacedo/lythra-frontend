import { useState } from 'react'
import { PageStateBoundary } from '../components/PageStateBoundary'
import { TaskFilters } from '../components/TaskFilters'
import { TaskForm } from '../components/TaskForm'
import { TaskList } from '../components/TaskList'
import { useTasks } from '../hooks/useTasks'
import styles from '../styles/pages/TasksPage.module.css'

const FILTROS_INICIAIS = {
  busca: '',
  status: 'todas',
  prioridade: 'todas',
  ordenarPor: 'recente',
}

function TasksPage() {
  const [filtros, setFiltros] = useState(FILTROS_INICIAIS)
  const { dados: tasks, carregando, erro, recarregar } = useTasks(filtros)

  const jaFiltrou =
    filtros.busca.trim() !== '' ||
    filtros.status !== 'todas' ||
    filtros.prioridade !== 'todas'

  return (
    <div className={styles.wrapper}>
      <header className={styles.cabecalho}>
        <h1 className={styles.titulo}>Organize suas tarefas</h1>
        <p className={styles.subtitulo}>Mantenha sua produtividade em dia.</p>
      </header>

      <section className={styles.card}>
        <TaskForm aoSalvar={recarregar} />
      </section>

      <section className={styles.card}>
        <TaskFilters filtros={filtros} onChangeFiltros={setFiltros} />
      </section>

      <PageStateBoundary
        carregando={carregando}
        erro={erro}
        recarregar={recarregar}
        mensagemCarregando="Carregando tarefas..."
      >
        <TaskList tasks={tasks || []} jaFiltrou={jaFiltrou} aoAlterar={recarregar} />
      </PageStateBoundary>
    </div>
  )
}

export { TasksPage }