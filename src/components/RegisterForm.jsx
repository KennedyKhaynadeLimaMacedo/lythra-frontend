import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuth } from '../context/AuthContext'

// Schema de validação Zod
const cadastroSchema = z.object({
  nome: z.string().min(2, 'O nome deve ter pelo menos 2 caracteres'),
  email: z.string().email('E-mail inválido'),
  senha: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres'),
  aceitaTermos: z.literal(true, {
    errorMap: () => ({ message: 'Você precisa aceitar os termos' })
  })
})

export function RegisterForm() {
  const { cadastrar } = useAuth()
  const navigate = useNavigate()
  const [erroCadastro, setErroCadastro] = useState(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(cadastroSchema),
    defaultValues: { aceitaTermos: false }
  })

  async function aoSubmeter(dados) {
    setErroCadastro(null)
    try {
      await cadastrar({ nome: dados.nome, email: dados.email, senha: dados.senha })
      navigate('/tasks')
    } catch (error) {
      setErroCadastro(error.message)
    }
  }

  return (
    <form onSubmit={handleSubmit(aoSubmeter)}>
      {erroCadastro && <p style={{ color: 'red' }}>{erroCadastro}</p>}

      <div>
        <label>Nome</label>
        <input type="text" {...register('nome')} />
        {errors.nome && <span>{errors.nome.message}</span>}
      </div>

      <div>
        <label>E-mail</label>
        <input type="email" {...register('email')} />
        {errors.email && <span>{errors.email.message}</span>}
      </div>

      <div>
        <label>Senha</label>
        <input type="password" {...register('senha')} />
        {errors.senha && <span>{errors.senha.message}</span>}
      </div>

      <div>
        <label>
          <input type="checkbox" {...register('aceitaTermos')} />
          Aceito os termos de uso
        </label>
        {errors.aceitaTermos && <span>{errors.aceitaTermos.message}</span>}
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Cadastrando...' : 'Cadastrar'}
      </button>
    </form>
  )
}