export function formatarPrazo(data) {
  if (!data) return ''
  
  const dataObj = new Date(data)
  if (isNaN(dataObj.getTime())) return ''

  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).format(dataObj)
}

export function estaAtrasada(dataPrazo) {
  if (!dataPrazo) return false

  const prazo = new Date(dataPrazo)
  const hoje = new Date()

  // Zera as horas para comparar apenas os dias
  hoje.setHours(0, 0, 0, 0)
  prazo.setHours(0, 0, 0, 0)

  return prazo < hoje
}