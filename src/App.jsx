
import { BrowserRouter, Route, Routes } from 'react-router-dom'


import Menu from './pages/Menu'
import AdminConfig from './pages/AdminConfig'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path= "/" element={<AdminConfig/>}/>
         <Route path= "/menu" element={<Menu/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
