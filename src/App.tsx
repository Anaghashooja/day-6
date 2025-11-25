 import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import './App.css'
import Files from './pages/files'
import StudentForm from './pages/grade'


function App() {
   
  return (
    <><Router>
     <Routes>
      <Route path='/files' element={<Files/>}/>
      <Route path='/grade' element={<StudentForm/>}/>


     </Routes>
    </Router>
       
    </>
  )
}

export default App
