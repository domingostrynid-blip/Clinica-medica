import { useState, useEffect } from 'react'
import supabase from '../supabase'
import MenuLateral from '../Components/MenuLateral'
import Cabecalho from '../Components/Cabecalho'

function Pacientes() {
  const [mostrarFormulario, setMostrarFormulario] = useState(false)

  const [nome, setNome] = useState('')
  const [idade, setIdade] = useState('')
  const [telefone, setTelefone] = useState('')

  const [pacientes, setPacientes] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    buscarPacientes()
  }, [])

  // Buscar pacientes no Supabase
  async function buscarPacientes() {
    const { data, error } = await supabase
      .from('Pacientes')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      setErro(error.message)
    } else {
      setPacientes(data)
    }

    setCarregando(false)
  }

  // Cadastrar paciente
  async function cadastrarPaciente(e) {
    e.preventDefault()
    setErro('')

    const novoPaciente = {
      Nome: nome,
      Idade: Number(idade),
      Telefone: telefone
    }

    const { data, error } = await supabase
      .from('Pacientes')
      .insert([novoPaciente])
      .select()

    if (error) {
      setErro(error.message)
      return
    }

    setPacientes([data[0], ...pacientes])

    setNome('')
    setIdade('')
    setTelefone('')
    setMostrarFormulario(false)
  }

  return (
    <div className="layout">
      <MenuLateral />

      <main className="conteudo">
        <Cabecalho />

        <section className="dashboard">
          <h1>Pacientes</h1>
          <p>Lista de pacientes cadastrados.</p>

          <button
            className="botao-adicionar"
            onClick={() => setMostrarFormulario(!mostrarFormulario)}
          >
            {mostrarFormulario
              ? 'Fechar formulário'
              : '+ Adicionar novo paciente'}
          </button>

          {mostrarFormulario && (
            <form onSubmit={cadastrarPaciente}>
              <h2>Novo paciente</h2>

              <input
                type="text"
                placeholder="Nome completo"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
              />

              <input
                type="number"
                placeholder="Idade"
                value={idade}
                onChange={(e) => setIdade(e.target.value)}
                required
              />

              <input
                type="tel"
                placeholder="Telefone"
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
                required
              />

              <button type="submit">Salvar paciente</button>
            </form>
          )}

          <h2>Pacientes cadastrados</h2>

          {carregando && <p>Carregando pacientes...</p>}

          {erro && <p>{erro}</p>}

          <table className="tabela-pacientes">
            <thead>
              <tr>
                <th>Nome</th>
                <th>Idade</th>
                <th>Telefone</th>
              </tr>
            </thead>

            <tbody>
              {pacientes.map((paciente) => (
                <tr
                  key={`${paciente.Nome}-${paciente.Telefone}-${paciente.created_at}`}
                >
                  <td>{paciente.Nome}</td>
                  <td>{paciente.Idade}</td>
                  <td>{paciente.Telefone}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {!carregando && pacientes.length === 0 && (
            <p>Nenhum paciente cadastrado.</p>
          )}
        </section>
      </main>
    </div>
  )
}

export default Pacientes