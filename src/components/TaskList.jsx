
import { EmptyState } from './EmptyState'
import { TaskCard } from './TaskCard'
import styles from '../styles/components/TaskList.module.css'

function TaskList({ tasks = [], jaFiltrou, aoAlterar }) {
  const lista = Array.isArray(tasks) ? tasks : []

  if (lista.length === 0) {
    if (jaFiltrou) {
      return (
        <EmptyState
          title="Nenhuma tarefa encontrada"
          description="Tente ajustar os filtros de busca para encontrar o que procura."
        />
      )
    }

    return (
      <EmptyState
        title="Nenhuma tarefa cadastrada"
        description="Crie sua primeira tarefa utilizando o formulário acima."
      />
    )
  }

  return (
    <div className={styles.lista}>
      {lista.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          aoAlterar={aoAlterar}
        />
      ))}
    </div>
  )
}

export { TaskList }
