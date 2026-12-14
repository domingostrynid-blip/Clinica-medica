import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [mostrarSenha, setMostrarSenha] = useState(false)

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
    <div className="login-pagina">

      <div className="login-imagem">
        <img
          src="/fundo-medico.jpg"
          alt="Recepção da Clínica Vitalis"
        />

        <div className="login-nome">
          <h1>Clínica Vitalis</h1>
          <p>Cuidando de você sempre!</p>
        </div>
      </div>

      <div className="login-painel">

        <div className="login-caixa">

          <div className="login-logo">
            <svg viewBox="0 0 100 100" width="90" height="90" fill="none">
              <path
                d="M50 88 C40 78 10 57 10 32 C10 5 43 0 50 25 C57 0 90 5 90 32 C90 57 60 78 50 88Z"
                fill="#064783"
              />
              <path
                d="M18 48 H36 L45 27 L55 65 L65 42 L72 48 H84"
                stroke="white"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <h1>Clínica Vitalis</h1>

          <p className="login-subtitulo">
            Sistema de Gestão
          </p>

          <div className="login-linha"></div>

          <h2>Bem-vindo!</h2>

          <p className="login-descricao">
            Faça seu login para continuar.
          </p>

          <form onSubmit={entrar}>

            <label>E-mail</label>

            <div className="login-campo">
              <span>✉</span>
              <input
                type="email"
                placeholder="Digite seu e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <label>Senha</label>

            <div className="login-campo">
              <span>🔒</span>
              <input
                type={mostrarSenha ? 'text' : 'password'}
                placeholder="Digite sua senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
              />

              <button
                type="button"
                className="login-mostrar-senha"
                onClick={() => setMostrarSenha(!mostrarSenha)}
              >
                {mostrarSenha ? 'Ocultar' : 'Mostrar'}
              </button>
            </div>

            {erro && <p className="login-erro">{erro}</p>}

            <button type="submit">
              ➜ Entrar
            </button>

          </form>

          <div className="login-rodape">
            <span>♥</span>
            <p>Cuidando de você sempre!</p>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Login