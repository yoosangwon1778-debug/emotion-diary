import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import New from './pages/New'
import Diary from './pages/Diary'
import Edit from './pages/Edit'
import Notfound from './pages/Notfound'
import Header from './components/Header'
import Button from './components/Button'
import { getEmotionImage } from './util/getEmotionimage'

function App() {
  return (
    <div>
      <Header
        title="header"
        leftChild={<Button text="Left"/>}
        rightChild={<Button text="right"/>}
      />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/new' element={<New />} />
        <Route path='/edit/:id' element={<Edit />} />
        <Route path='/diary/:id' element={<Diary />} />
        <Route path='*' element={<Notfound />} />
      </Routes>
    </div>
  )
}

export default App
