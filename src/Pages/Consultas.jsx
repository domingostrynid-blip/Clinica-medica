import { useState } from 'react'
import MenuLateral from '../Components/MenuLateral'
import Cabecalho from '../Components/Cabecalho'

function Consultas() {
  const [mostrarFormulario, setMostrarFormulario] = useState(false)

  const [paciente, setPaciente] = useState('')
  const [medico, setMedico] = useState('')
  const [data, setData] = useState('')
  const [consultas, setConsultas] = useState([])

  function cadastrarConsulta(e) {
    e.preventDefault()

    const novaConsulta = {
      id: Date.now(),
      paciente,
      medico,
      data
    }

    setConsultas([...consultas, novaConsulta])

    setPaciente('')
    setMedico('')
    setData('')
    setMostrarFormulario(false)
  }

  return (
    <div className="layout">
      <MenuLateral />

      <main className="conteudo">
        <Cabecalho />

        <section className="dashboard">
          <h1>Consultas</h1>
          <p>Lista de consultas agendadas.</p>

          <button
            className="botao-adicionar"
            onClick={() => setMostrarFormulario(!mostrarFormulario)}
          >
            {mostrarFormulario ? 'Fechar formulário' : '+ Adicionar nova consulta'}
          </button>

          {mostrarFormulario && (
            <form onSubmit={cadastrarConsulta}>
              <h2>Agendar consulta</h2>

              <input
                type="text"
                placeholder="Nome do paciente"
                value={paciente}
                onChange={(e) => setPaciente(e.target.value)}
                required
              />

              <input
                type="text"
                placeholder="Nome do médico"
                value={medico}
                onChange={(e) => setMedico(e.target.value)}
                required
              />

              <input
                type="date"
                value={data}
                onChange={(e) => setData(e.target.value)}
                required
              />

              <button type="submit">Salvar consulta</button>
            </form>
          )}

          <h2>Consultas agendadas</h2>

          <table className="tabela-pacientes">
            <thead>
              <tr>
                <th>Paciente</th>
                <th>Médico</th>
                <th>Data</th>
              </tr>
            </thead>

            <tbody>
              {consultas.map((consulta) => (
                <tr key={consulta.id}>
                  <td>{consulta.paciente}</td>
                  <td>{consulta.medico}</td>
                  <td>{consulta.data}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {consultas.length === 0 && (
            <p>Nenhuma consulta agendada.</p>
          )}
        </section>
      </main>
    </div>
  )
}

export default Consultas