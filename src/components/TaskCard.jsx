
import { useState } from 'react'
import { useAtualizarTask } from '../hooks/useAtualizarTask'
import { useExcluirTask } from '../hooks/useExcluirTask'
import { estaAtrasada, formatarPrazo } from '../utils/formatadores'
import { Button } from './Button'
import { Modal } from './Modal'
import { PriorityBadge } from './PriorityBadge'
import { TaskForm } from './TaskForm'
import styles from '../styles/components/TaskCard.module.css'

function TaskCard({ task, aoAlterar }) {
  const [editando, setEditando] = useState(false)
  const [confirmandoExclusao, setConfirmandoExclusao] = useState(false)
  const [erro, setErro] = useState(null)

  const { atualizar, enviando: atualizando } =
    useAtualizarTask(aoAlterar)

  const { excluir, enviando: excluindo } =
    useExcluirTask(aoAlterar)

  const concluida = task.status === 'concluida'
  const atrasada = estaAtrasada(task)

  async function aoAlternarStatus() {
    setErro(null)

    try {
      await atualizar(task.id, {
        status: concluida ? 'pendente' : 'concluida',
      })
    } catch (e) {
      setErro(e.message || 'Não foi possível atualizar a tarefa.')
    }
  }

  async function aoConfirmarExclusao() {
    setErro(null)

    try {
      await excluir(task.id)
      setConfirmandoExclusao(false)
    } catch (e) {
      setErro(e.message || 'Não foi possível excluir a tarefa.')
    }
  }

  function aoSalvarEdicao() {
    setEditando(false)
    aoAlterar?.()
  }

  return (
    <>
      <div className={`${styles.card} ${concluida ? styles.concluida : ''}`}>
        <div className={styles.linha}>
          <input
            type="checkbox"
            checked={concluida}
            onChange={aoAlternarStatus}
            disabled={atualizando}
            aria-label={`Marcar tarefa "${task.titulo}" como concluída`}
            className={styles.checkbox}
          />

          <div className={styles.info}>
            <div className={styles.header}>
              <h3 className={styles.titulo}>
                {task.titulo}
              </h3>

              <PriorityBadge prioridade={task.prioridade} />
            </div>

            {task.prazo && (
              <span
                className={`${styles.prazo} ${
                  atrasada ? styles.prazoAtrasado : ''
                }`}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>

                {formatarPrazo(task.prazo)}
              </span>
            )}
          </div>

          <div className={styles.acoes}>
            <Button
              variant="ghost"
              onClick={() => {
                setErro(null)
                setEditando(true)
              }}
              aria-label={`Editar tarefa ${task.titulo}`}
            >
              Editar
            </Button>

            <Button
              variant="ghost"
              onClick={() => {
                setErro(null)
                setConfirmandoExclusao(true)
              }}
              aria-label={`Excluir tarefa ${task.titulo}`}
            >
              Excluir
            </Button>
          </div>
        </div>

        {erro && (
          <p className={styles.erro} role="alert">
            {erro}
          </p>
        )}
      </div>

      <Modal
        open={editando}
        onClose={() => setEditando(false)}
        title="Editar tarefa"
      >
        <TaskForm
          tarefaEmEdicao={task}
          aoSalvar={aoSalvarEdicao}
          aoCancelar={() => setEditando(false)}
        />
      </Modal>

      <Modal
        open={confirmandoExclusao}
        onClose={() => setConfirmandoExclusao(false)}
        title="Excluir tarefa"
      >
        <p className={styles.confirmacaoTexto}>
          Tem certeza que deseja excluir{' '}
          <strong>"{task.titulo}"</strong>?
          Essa ação não pode ser desfeita.
        </p>

        <div className={styles.confirmacaoAcoes}>
          <Button
            variant="ghost"
            onClick={() => setConfirmandoExclusao(false)}
            disabled={excluindo}
          >
            Cancelar
          </Button>

          <Button
            variant="danger"
            onClick={aoConfirmarExclusao}
            disabled={excluindo}
          >
            {excluindo ? 'Excluindo...' : 'Excluir'}
          </Button>
        </div>
      </Modal>
    </>
  )
}

export { TaskCard }
