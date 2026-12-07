import React, { useContext } from 'react'
import Button from './Button'
import { ThemeContext } from '../App'
import './ThemeToggle.css'


const ThemeToggle = () => {
    const {theme,toggleTheme}=useContext(ThemeContext)
  return(
    <div className='ThemeToggle'>
        <Button text={theme==='dark'? '☀️ 라이트 모드' : '🌙 다크 모드'} onClick={toggleTheme}/>
        <h1 className='app-title'>🎬 나의 영화·드라마 리뷰</h1>
    </div>
  )
}
export default ThemeToggle
