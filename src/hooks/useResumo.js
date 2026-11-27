
import { useEffect } from 'react'
import { taskService } from '../services/taskService'
import { useAsync } from './useAsync'

function useResumo() {
  const { data, loading, error, execute } = useAsync(taskService.resumo)

  useEffect(() => {
    execute().catch(() => {})
  }, [execute])

  return {
    dado: data,
    carregando: loading,
    erro: error,
    recarregar: execute,
  }
}

export { useResumo }
