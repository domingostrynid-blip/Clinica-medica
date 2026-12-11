import { Navigate } from 'react-router-dom'

function RotaProtegida({ children }) {
  const usuarioLogado = localStorage.getItem('logado')

  if (!usuarioLogado) {
    return <Navigate to="/" />
  }

  return children
}

export default RotaProtegida