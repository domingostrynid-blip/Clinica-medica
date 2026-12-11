function LinhaPaciente({ paciente }) {
  return (
    <tr>
      <td>{paciente.nome}</td>
      <td>{paciente.idade}</td>
      <td>{paciente.telefone}</td>
    </tr>
  )
}

export default LinhaPaciente