import { Link, Route, Routes } from 'react-router'
import './App.css'
import Productos from "./pages/Productos"
import Contacto from "./pages/Contacto"
import Alumno from './components/Alumno'
import PsoE from './pages/PSOE'
import PP from './pages/PP'
import Vox from './pages/Vox'
import Sumar from './pages/Sumar'

function App() {
 
  return (
    <>
    <nav className='flex flex-wrap justify-center gap-4 py-4'>
      <Link to='/'>Inicio</Link>
      <Link to='/psoe'>PSOE</Link>
      <Link to='/pp'>PP</Link>
      <Link to='/vox'>Vox</Link>
      <Link to='/sumar'>Sumar</Link>
      <Link to='/pro'>Productos</Link>
      <Link to='/con'>Contacto</Link>
    </nav>
    <Routes>
      <Route path='/' element={
        <main>
          <h1 className='text-[hotpink]!'>Bienvenida</h1>
          <Alumno nombre="Anxo" edad={22}/>
        </main>
      } />
      <Route path='/psoe' element={<PsoE/>} />
      <Route path='/pp' element={<PP/>} />
      <Route path='/vox' element={<Vox/>} />
      <Route path='/sumar' element={<Sumar/>} />
      <Route path='/pro' element={<Productos/>}></Route>
      <Route path='/con' element={<Contacto/>}></Route>
    </Routes>
    </>
  )
}

export default App
