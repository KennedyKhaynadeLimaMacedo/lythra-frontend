
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
  Clock,
  PartyPopper,
  Calendar,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

import { Card } from '../components/Card'
import { EmptyState } from '../components/EmptyState'
import { PageStateBoundary } from '../components/PageStateBoundary'
import { PriorityBadge } from '../components/PriorityBadge'
import { StatCard } from '../components/StatCard'

import { useAuth } from '../context/AuthContext'
import { useTasks } from '../hooks/useTasks'
import { useResumo } from '../hooks/useResumo'

import { estaAtrasada, formatarPrazo } from '../utils/tasks'

import styles from '../styles/pages/DashboardPage.module.css'

const MAX_PROXIMAS = 5

function DashboardPage() {
  const { usuario } = useAuth()
  const navigate = useNavigate()

  const {
    dado: resumo,
    carregando: carregandoResumo,
    erro: erroResumo,
    recarregar: recarregarResumo,
  } = useResumo()

  const {
    dado: proximas,
    carregando: carregandoTasks,
    erro: erroTasks,
    recarregar: recarregarTasks,
  } = useTasks({
    status: 'pendente',
    ordenarPor: 'prazo',
    limite: MAX_PROXIMAS,
  })

  const primeiroNome = usuario?.nome?.split(' ')[0] || 'usuário'

  const carregando = carregandoResumo || carregandoTasks
  const erro = erroResumo || erroTasks

  function recarregar() {
    recarregarResumo()
    recarregarTasks()
  }

  const tarefasProximas = proximas ?? []

  const total = resumo?.total ?? 0
  const pendentes = resumo?.pendentes ?? 0
  const concluidas = resumo?.concluidas ?? 0
  const atrasadas = resumo?.atrasadas ?? 0

  return (
    <div className={styles.wrapper}>
      <div className={styles.cabecalho}>
        <h1 className={styles.titulo}>
          Olá, {primeiroNome}
        </h1>

        <p className={styles.subtitulo}>
          Aqui está um resumo das suas tarefas.
        </p>
      </div>

      <PageStateBoundary
        carregando={carregando}
        erro={erro}
        recarregar={recarregar}
        mensagemCarregando="Carregando seu painel..."
      >
        <div className={styles.stats}>
          <StatCard
            icon={ClipboardList}
            label="Total"
            value={total}
          />

          <StatCard
            icon={Clock}
            label="Pendentes"
            value={pendentes}
            tone="primary"
          />

          <StatCard
            icon={CheckCircle2}
            label="Concluídas"
            value={concluidas}
            tone="success"
          />

          <StatCard
            icon={AlertTriangle}
            label="Atrasadas"
            value={atrasadas}
            tone="danger"
          />
        </div>

        <Card className={styles.proximasCard}>
          <div className={styles.proximasCabecalho}>
            <h2 className={styles.proximasTitulo}>
              Próximas tarefas
            </h2>

            <Link
              to="/tasks"
              className={styles.verTodas}
            >
              Ver todas
            </Link>
          </div>

          {tarefasProximas.length > 0 ? (
            <ul className={styles.proximasLista}>
              {tarefasProximas.map((task) => (
                <li
                  key={task.id}
                  className={styles.proximaItem}
                >
                  <PriorityBadge
                    prioridade={task.prioridade}
                  />

                  <span className={styles.proximaTitulo}>
                    {task.titulo}
                  </span>

                  {task.prazo ? (
                    <span
                      className={`${styles.proximaPrazo} ${
                        estaAtrasada(task)
                          ? styles.proximaPrazoAtrasado
                          : ''
                      }`}
                    >
                      {estaAtrasada(task) ? (
                        <AlertTriangle
                          size={14}
                          aria-hidden="true"
                        />
                      ) : (
                        <Calendar
                          size={14}
                          aria-hidden="true"
                        />
                      )}

                      {formatarPrazo(task.prazo)}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : total === 0 ? (
            <EmptyState
              icon={ClipboardList}
              title="Você ainda não tem tarefas"
              description="Crie a primeira para começar a organizar seu dia."
              actionLabel="Criar tarefa"
              onAction={() => navigate('/tasks')}
              titleAs="h3"
            />
          ) : (
            <EmptyState
              icon={PartyPopper}
              title="Tudo em dia!"
              description="Nenhuma tarefa pendente no momento."
              titleAs="h3"
            />
          )}
        </Card>
      </PageStateBoundary>
    </div>
  )
}

export { DashboardPage }
