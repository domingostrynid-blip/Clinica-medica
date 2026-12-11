import { useState } from 'react'
import MenuLateral from '../Components/MenuLateral'
import Cabecalho from '../Components/Cabecalho'

function Medicos() {
  const [mostrarFormulario, setMostrarFormulario] = useState(false)

  const [nome, setNome] = useState('')
  const [especialidade, setEspecialidade] = useState('')
  const [email, setEmail] = useState('')
  const [medicos, setMedicos] = useState([])

  function cadastrarMedico(e) {
    e.preventDefault()

    const novoMedico = {
      id: Date.now(),
      nome,
      especialidade,
      email
    }

    setMedicos([...medicos, novoMedico])

    setNome('')
    setEspecialidade('')
    setEmail('')
    setMostrarFormulario(false)
  }

  return (
    <div className="layout">
      <MenuLateral />

      <main className="conteudo">
        <Cabecalho />

        <section className="dashboard">
          <h1>Médicos</h1>
          <p>Lista de médicos cadastrados.</p>

          <button
            className="botao-adicionar"
            onClick={() => setMostrarFormulario(!mostrarFormulario)}
          >
            {mostrarFormulario ? 'Fechar formulário' : '+ Adicionar novo médico'}
          </button>

          {mostrarFormulario && (
            <form onSubmit={cadastrarMedico}>
              <h2>Novo médico</h2>

              <input
                type="text"
                placeholder="Nome do médico"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
              />

              <input
                type="text"
                placeholder="Especialidade"
                value={especialidade}
                onChange={(e) => setEspecialidade(e.target.value)}
                required
              />

              <input
                type="email"
                placeholder="E-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button type="submit">Salvar médico</button>
            </form>
          )}

          <h2>Médicos cadastrados</h2>

          <table className="tabela-pacientes">
            <thead>
              <tr>
                <th>Nome</th>
                <th>Especialidade</th>
                <th>E-mail</th>
              </tr>
            </thead>

            <tbody>
              {medicos.map((medico) => (
                <tr key={medico.id}>
                  <td>{medico.nome}</td>
                  <td>{medico.especialidade}</td>
                  <td>{medico.email}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {medicos.length === 0 && (
            <p>Nenhum médico cadastrado.</p>
          )}
        </section>
      </main>
    </div>
  )
}

export default Medicos