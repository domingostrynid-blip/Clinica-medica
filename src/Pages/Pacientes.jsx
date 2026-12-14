import { useState, useEffect } from 'react'
import supabase from '../supabase'
import MenuLateral from '../Components/MenuLateral'
import Cabecalho from '../Components/Cabecalho'

function Pacientes() {
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [editando, setEditando] = useState(false)
  const [nomeOriginal, setNomeOriginal] = useState('')

  const [nome, setNome] = useState('')
  const [idade, setIdade] = useState('')
  const [telefone, setTelefone] = useState('')

  const [pacientes, setPacientes] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    buscarPacientes()
  }, [])

  // Buscar pacientes
  async function buscarPacientes() {
    setCarregando(true)
    setErro('')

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

  // Limpar formulário
  function limparFormulario() {
    setNome('')
    setIdade('')
    setTelefone('')
    setNomeOriginal('')
    setEditando(false)
    setMostrarFormulario(false)
  }

  // Verificar login
  async function verificarSessao() {
    const { data, error } = await supabase.auth.getSession()

    if (error) {
      setErro(error.message)
      return false
    }

    if (!data.session) {
      setErro('Você precisa estar logado.')
      return false
    }

    return true
  }

  // Cadastrar paciente
  async function cadastrarPaciente(e) {
    e.preventDefault()
    setErro('')

    if (!(await verificarSessao())) return

    const novoPaciente = {
      Nome: nome,
      Idade: Number(idade),
      Telefone: telefone
    }

    const { error } = await supabase
      .from('Pacientes')
      .insert([novoPaciente])

    if (error) {
      setErro(error.message)
      return
    }

    limparFormulario()
    buscarPacientes()
  }

  // Preparar edição
  function editarPaciente(paciente) {
    setNomeOriginal(paciente.Nome)
    setNome(paciente.Nome)
    setIdade(String(paciente.Idade))
    setTelefone(paciente.Telefone)

    setEditando(true)
    setMostrarFormulario(true)
    setErro('')
  }

  // Atualizar paciente
  async function atualizarPaciente(e) {
    e.preventDefault()
    setErro('')

    if (!(await verificarSessao())) return

    const dadosAtualizados = {
      Nome: nome,
      Idade: Number(idade),
      Telefone: telefone
    }

    const { error } = await supabase
      .from('Pacientes')
      .update(dadosAtualizados)
      .eq('Nome', nomeOriginal)

    if (error) {
      setErro(error.message)
      return
    }

    limparFormulario()
    buscarPacientes()
  }

  // Excluir paciente
  async function excluirPaciente(nomePaciente) {
    const confirmar = window.confirm(
      `Deseja realmente excluir o paciente ${nomePaciente}?`
    )

    if (!confirmar) return

    setErro('')

    if (!(await verificarSessao())) return

    const { error } = await supabase
      .from('Pacientes')
      .delete()
      .eq('Nome', nomePaciente)

    if (error) {
      setErro(error.message)
      return
    }

    buscarPacientes()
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
            onClick={() => {
              if (mostrarFormulario) {
                limparFormulario()
              } else {
                setEditando(false)
                setErro('')
                setMostrarFormulario(true)
              }
            }}
          >
            {mostrarFormulario
              ? 'Fechar formulário'
              : '+ Adicionar novo paciente'}
          </button>

          {mostrarFormulario && (
            <form
              onSubmit={
                editando
                  ? atualizarPaciente
                  : cadastrarPaciente
              }
            >
              <h2>
                {editando ? 'Editar paciente' : 'Novo paciente'}
              </h2>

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

              <button type="submit">
                {editando ? 'Salvar alterações' : 'Salvar paciente'}
              </button>

              {editando && (
                <button type="button" onClick={limparFormulario}>
                  Cancelar edição
                </button>
              )}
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
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {pacientes.map((paciente) => (
                <tr key={paciente.Nome}>
                  <td>{paciente.Nome}</td>
                  <td>{paciente.Idade}</td>
                  <td>{paciente.Telefone}</td>

                  <td>
                    <button
                      type="button"
                      onClick={() => editarPaciente(paciente)}
                    >
                      Editar
                    </button>

                    <button
                      type="button"
                      onClick={() => excluirPaciente(paciente.Nome)}
                    >
                      Excluir
                    </button>
                  </td>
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