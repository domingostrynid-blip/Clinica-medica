import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Dashboard from './Pages/Dashboard'
import Pacientes from './Pages/Pacientes'
import Medicos from './Pages/Medicos'
import Consultas from './Pages/Consultas'
import Login from './Pages/Login'
import RotaProtegida from './Components/RotaProtegida'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <RotaProtegida>
              <Dashboard />
            </RotaProtegida>
          }
        />

        <Route
          path="/pacientes"
          element={
            <RotaProtegida>
              <Pacientes />
            </RotaProtegida>
          }
        />

        <Route
          path="/medicos"
          element={
            <RotaProtegida>
              <Medicos />
            </RotaProtegida>
          }
        />

        <Route
          path="/consultas"
          element={
            <RotaProtegida>
              <Consultas />
            </RotaProtegida>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App