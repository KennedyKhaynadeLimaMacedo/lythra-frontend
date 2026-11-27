
import { useState } from 'react'
import { PageStateBoundary } from '../components/PageStateBoundary'
import { TaskFilters } from '../components/TaskFilters'
import { TaskForm } from '../components/TaskForm'
import { TaskList } from '../components/TaskList'
import { useTasks } from '../hooks/useTasks'
import styles from '../styles/pages/TasksPage.module.css'

const POR_PAGINA = 20

const FILTROS_INICIAIS = {
  busca: '',
  status: 'todas',
  prioridade: 'todas',
  ordenarPor: 'recente',
}

function TasksPage() {
  const [filtros, setFiltros] = useState(FILTROS_INICIAIS)
  const [limite, setLimite] = useState(POR_PAGINA)

  const {
    dado: tasks,
    total,
    carregando,
    erro,
    recarregar,
  } = useTasks({ ...filtros, limite })

  const tarefas = tasks || []

  const jaFiltrou =
    filtros.busca.trim() !== '' ||
    filtros.status !== 'todas' ||
    filtros.prioridade !== 'todas'

  function handleChangeFiltros(novosFiltros) {
    setFiltros(novosFiltros)
    setLimite(POR_PAGINA)
  }

  function carregarMais() {
    setLimite((limiteAtual) => limiteAtual + POR_PAGINA)
  }

  return (
    <div className={styles.wrapper}>
      <header className={styles.cabecalho}>
        <h1 className={styles.titulo}>Organize suas tarefas</h1>
        <p className={styles.subtitulo}>
          Mantenha sua produtividade em dia.
        </p>
      </header>

      <section className={styles.card}>
        <TaskForm aoSalvar={recarregar} />
      </section>

      <section className={styles.card}>
        <TaskFilters
          filtros={filtros}
          onChangeFiltros={handleChangeFiltros}
        />
      </section>

      <PageStateBoundary
        carregando={carregando}
        erro={erro}
        recarregar={recarregar}
        mensagemCarregando="Carregando tarefas..."
      >
        <>
          <TaskList
            tasks={tarefas}
            jaFiltrou={jaFiltrou}
            aoAlterar={recarregar}
          />

          <div className={styles.paginacao}>
            <span>
              Mostrando {tarefas.length} de {total ?? tarefas.length} tarefas
            </span>

            {tarefas.length < (total ?? tarefas.length) && (
              <button
                type="button"
                className={styles.botaoCarregar}
                onClick={carregarMais}
              >
                Carregar mais
              </button>
            )}
          </div>
        </>
      </PageStateBoundary>
    </div>
  )
}

export { TasksPage }
