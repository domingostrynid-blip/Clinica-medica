import { useNavigate } from 'react-router-dom'

function MenuLateral() {
  const navegar = useNavigate()

  function sair() {
    localStorage.removeItem('logado')
    navegar('/')
  }

  return (
    <aside className="menu-lateral">
      <h2>Clínica Médica</h2>
      <p className="subtitulo-menu">Sistema de Gestão</p>

      <nav>
        <a href="/dashboard">⌂ Dashboard</a>
        <a href="/pacientes">♙ Pacientes</a>
        <a href="/medicos">⚕ Médicos</a>
        <a href="/consultas">▣ Consultas</a>
      </nav>

      <button onClick={sair}>
        Sair do sistema
      </button>
    </aside>
  )
}

export default MenuLateral