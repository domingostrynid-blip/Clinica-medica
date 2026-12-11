import MenuLateral from '../Components/MenuLateral'
import Cabecalho from '../Components/Cabecalho'
import Cartao from '../Components/Cartao'

function Dashboard() {
  return (
    <div className="layout">
      <MenuLateral />

      <main className="conteudo">
        <Cabecalho />

        <section className="dashboard">
          <h1>Dashboard</h1>
          <p>Visão geral da clínica médica.</p>

          <div className="cartoes">
            <Cartao
              titulo="Total de pacientes"
              valor="120"
            />

            <Cartao
              titulo="Médicos cadastrados"
              valor="8"
            />

            <Cartao
              titulo="Consultas agendadas"
              valor="25"
            />
          </div>
        </section>
      </main>
    </div>
  )
}

export default Dashboard