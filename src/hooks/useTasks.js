import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { taskService } from '../services/taskService'

const PESO_PRIORIDADE = {
  urgente: 0,
  alta: 1,
  media: 2,
  baixa: 3,
}

function ordenar(tasks, ordenarPor) {
  const copia = [...tasks]

  if (ordenarPor === 'prazo') {
    return copia.sort((a, b) => {
      if (!a.prazo) return 1
      if (!b.prazo) return -1
      return new Date(`${a.prazo}T00:00:00`) - new Date(`${b.prazo}T00:00:00`)
    })
  }

  if (ordenarPor === 'prioridade') {
    return copia.sort(
      (a, b) =>
        (PESO_PRIORIDADE[a.prioridade] ?? 99) -
        (PESO_PRIORIDADE[b.prioridade] ?? 99)
    )
  }

  return copia.sort(
    (a, b) => new Date(b.criadoEm) - new Date(a.criadoEm)
  )
}

function useTasks(filtros = {}) {
  const { usuario } = useAuth()
  const [dados, setDados] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)

  const {
    busca = '',
    status = 'todas',
    prioridade = 'todas',
    ordenarPor = 'recente',
  } = filtros

  const buscar = useCallback(async () => {
    if (!usuario?.id) {
      setDados([])
      setCarregando(false)
      return
    }

    setCarregando(true)
    setErro(null)

    try {
      const tasks = await taskService.listarPorUsuario(usuario.id)
      const lista = Array.isArray(tasks) ? tasks : []
      const termo = busca.trim().toLowerCase()

      const filtradas = lista.filter((task) => {
        const titulo = String(task.titulo ?? '').toLowerCase()
        const bateBusca = termo === '' || titulo.includes(termo)
        const bateStatus = status === 'todas' || task.status === status
        const batePrioridade =
          prioridade === 'todas' || task.prioridade === prioridade

        return bateBusca && bateStatus && batePrioridade
      })

      setDados(ordenar(filtradas, ordenarPor))
    } catch (error) {
      setDados([])
      setErro(error)
    } finally {
      setCarregando(false)
    }
  }, [usuario?.id, busca, status, prioridade, ordenarPor])

  useEffect(() => {
    buscar()
  }, [buscar])

  return {
    dados,
    carregando,
    erro,
    recarregar: buscar,
  }
}

export { useTasks }
