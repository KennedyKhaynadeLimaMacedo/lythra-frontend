
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

function RedefinirSenhaPage() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')

  const [novaSenha, setNovaSenha] = useState('')
  const [confirmarSenha, setConfirmarSenha] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [carregando, setCarregando] = useState(false)
  const [sucesso, setSucesso] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setMensagem('')

    if (!token) {
      setMensagem('Link inválido. Solicite um novo e-mail.')
      return
    }

    if (novaSenha !== confirmarSenha) {
      setMensagem('As senhas não coincidem.')
      return
    }

    setCarregando(true)

    try {
      const baseUrl = import.meta.env.VITE_API_URL.replace(/\/$/, '')

      const resposta = await fetch(
        `${baseUrl}/usuarios/redefinir-senha`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            token,
            nova_senha: novaSenha,
          }),
        },
      )

      const dados = await resposta.json()

      if (!resposta.ok) {
        throw new Error(
          dados.detail || 'Não foi possível redefinir a senha.',
        )
      }

      setSucesso(true)
      setMensagem('Senha redefinida com sucesso!')
    } catch (erro) {
      setMensagem(erro.message || 'Erro ao redefinir a senha.')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <main style={{ maxWidth: '420px', margin: '60px auto', padding: '24px' }}>
      <h1>Redefinir senha</h1>

      {sucesso ? (
        <>
          <p>{mensagem}</p>
          <Link to="/login">Ir para o login</Link>
        </>
      ) : (
        <>
          {!token && (
            <p>O link de recuperação está inválido ou não contém um token.</p>
          )}

          <form onSubmit={handleSubmit}>
            <label htmlFor="novaSenha">Nova senha</label>
            <input
              id="novaSenha"
              type="password"
              value={novaSenha}
              onChange={(event) => setNovaSenha(event.target.value)}
              required
            />

            <label htmlFor="confirmarSenha">Confirmar nova senha</label>
            <input
              id="confirmarSenha"
              type="password"
              value={confirmarSenha}
              onChange={(event) => setConfirmarSenha(event.target.value)}
              required
            />

            {mensagem && <p role="alert">{mensagem}</p>}

            <button type="submit" disabled={carregando || !token}>
              {carregando ? 'Salvando...' : 'Redefinir senha'}
            </button>
          </form>
        </>
      )}
    </main>
  )
}

export { RedefinirSenhaPage }
