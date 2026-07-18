import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { obtenerDocentes, crearDocente } from './services/docentesService.js'
import manejarError from './utils/manejarError.js'
import Encabezado from './components/Encabezado.jsx'
import MenuNavegacion from './components/MenuNavegacion.jsx'
import PieDePagina from './components/PieDePagina.jsx'
import InicioPage from './pages/InicioPage.jsx'
import ListarDocentesPage from './pages/ListarDocentesPage.jsx'
import CrearDocentePage from './pages/CrearDocentePage.jsx'
import './App.css'

function App() {
  const [docentes, setDocentes] = useState([])
  const [cargando, setCargando] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState('')
  const [mensaje, setMensaje] = useState('')

  useEffect(() => {
    cargarDocentes()
  }, [])

  const cargarDocentes = async () => {
    setCargando(true)
    setError('')
    setMensaje('')

    try {
      const data = await obtenerDocentes()
      setDocentes(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(manejarError(err, 'Ocurrió un error al consultar el backend.'))
    } finally {
      setCargando(false)
    }
  }

  const manejarCrear = async (docente) => {
    setGuardando(true)
    setError('')
    setMensaje('')

    try {
      const nuevoDocente = await crearDocente(docente)
      setDocentes((actual) => [nuevoDocente, ...actual])
      setMensaje('Docente agregado correctamente.')
    } catch (err) {
      setError(manejarError(err, 'Ocurrió un error al guardar el docente.'))
      throw err
    } finally {
      setGuardando(false)
    }
  }

  return (
    <div className="app-shell container py-4">
      <Encabezado />
      <MenuNavegacion />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/inicio" replace />} />
          <Route path="/inicio" element={<InicioPage />} />
          <Route
            path="/docentes"
            element={
              <ListarDocentesPage
                docentes={docentes}
                cargando={cargando}
                error={error}
                success={mensaje}
                onReload={cargarDocentes}
              />
            }
          />
          <Route
            path="/crear"
            element={
              <CrearDocentePage
                onCrear={manejarCrear}
                loading={guardando}
                error={error}
                success={mensaje}
              />
            }
          />
        </Routes>
      </main>

      <PieDePagina />
    </div>
  )
}

export default App
