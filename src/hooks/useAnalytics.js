
import { useCallback, useEffect } from 'react'
import { taskService } from '../services/taskService'
import { useAsync } from './useAsync'

function useAnalytics(dias = 7) {
  const buscar = useCallback(
    () => taskService.analytics(dias),
    [dias],
  )

  const { data, loading, error, execute } = useAsync(buscar)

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

export { useAnalytics }
