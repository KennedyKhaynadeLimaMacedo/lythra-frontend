import { Input } from './Input'
import { Select } from './Select'
import styles from '../styles/components/TaskFilters.module.css'

function TaskFilters({ filtros, onChangeFiltros }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.buscaWrapper}>
        <svg className={styles.buscaIcon} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <Input
          className={styles.busca}
          placeholder="Buscar tarefas..."
          value={filtros.busca}
          onChange={(event) => onChangeFiltros({ ...filtros, busca: event.target.value })}
          aria-label="Buscar tarefas"
        />
      </div>

      <div className={styles.selects}>
        <Select
          value={filtros.status}
          onChange={(event) => onChangeFiltros({ ...filtros, status: event.target.value })}
          aria-label="Filtrar por status"
        >
          <option value="todas">Todas as tarefas</option>
          <option value="pendente">Pendentes</option>
          <option value="concluida">Concluídas</option>
        </Select>

        <Select
          value={filtros.prioridade}
          onChange={(event) => onChangeFiltros({ ...filtros, prioridade: event.target.value })}
          aria-label="Filtrar por prioridade"
        >
          <option value="todas">Todas as prioridades</option>
          <option value="urgente">Urgente</option>
          <option value="alta">Alta</option>
          <option value="media">Média</option>
          <option value="baixa">Baixa</option>
        </Select>

        <Select
          value={filtros.ordenarPor}
          onChange={(event) => onChangeFiltros({ ...filtros, ordenarPor: event.target.value })}
          aria-label="Ordenar por"
        >
          <option value="recente">Mais recentes</option>
          <option value="prazo">Prazo mais próximo</option>
          <option value="prioridade">Maior prioridade</option>
        </Select>
      </div>
    </div>
  )
}

export { TaskFilters }