
import { useCallback, useEffect } from 'react'

import { taskService } from '../services/taskService'
import { useAsync } from './useAsync'

function useTasks(filtros = {}) {
  const {
    busca = '',
    status = 'todas',
    prioridade = 'todas',
    ordenarPor = 'recente',
    limite = 20,
  } = filtros

  const termo = busca.trim()
  const buscaEfetiva = termo.length >= 3 ? termo : ''

  const buscar = useCallback(
    () =>
      taskService.listar({
        busca: buscaEfetiva,
        status,
        prioridade,
        ordenarPor,
        limite,
      }),
    [buscaEfetiva, status, prioridade, ordenarPor, limite],
  )

  const {
    data,
    loading,
    error,
    execute,
  } = useAsync(buscar)

  useEffect(() => {
    execute().catch(() => {})
  }, [execute])

  return {
    dado: data?.itens ?? null,
    total: data?.total ?? 0,
    carregando: loading,
    erro: error,
    recarregar: execute,
  }
}

export { useTasks }
