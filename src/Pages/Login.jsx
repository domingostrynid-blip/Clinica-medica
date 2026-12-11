import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')

  const navegar = useNavigate()

  function entrar(e) {
    e.preventDefault()

    if (email === 'admin@clinica.com' && senha === '123456') {
      localStorage.setItem('logado', 'sim')
      navegar('/dashboard')
    } else {
      setErro('E-mail ou senha incorretos!')
    }
  }

  return (
    <div className="tela-login">
      <div className="caixa-login">
        <h1>Clínica Médica</h1>
        <p>Sistema de Gestão</p>

        <h2>Bem-vindo!</h2>
        <p>Faça seu login para continuar.</p>

        <form onSubmit={entrar}>
          <label>E-mail</label>
          <input
            type="email"
            placeholder="Digite seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Senha</label>
          <input
            type="password"
            placeholder="Digite sua senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />

          {erro && <p>{erro}</p>}

          <button type="submit">Entrar</button>
        </form>
      </div>
    </div>
  )
}

export default Login