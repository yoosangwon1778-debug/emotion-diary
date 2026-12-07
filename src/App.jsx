
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Diary from './pages/Diary'
import Edit from './pages/Edit'
import Home from './pages/Home'
import New from './pages/New'
import NotFound from './pages/NotFound'
import { createContext, useEffect, useReducer, useRef, useState } from 'react'
import ThemeToggle from './components/ThemeToggle'

export const DiaryStateContext = createContext()
export const DiaryDispatchContext = createContext()
export const ThemeContext = createContext()

const LS_KEY = "movie-review"
const THEME_KEY = "movie-review-theme"

const mockData = [
  {
    id: 1,
    createdDate: new Date("2026-12-03").getTime(),
    emotionId: 1,
    content: '[영화] 인사이드 아웃 2 - 불안이 장면에서 울컥했다'
  },
  {
    id: 2,
    createdDate: new Date("2026-12-01").getTime(),
    emotionId: 3,
    content: '[드라마] 무빙 1화 - 시작은 느린데 궁금해서 계속 봄'
  },
  {
    id: 3,
    createdDate: new Date("2026-11-07").getTime(),
    emotionId: 5,
    content: '[영화] 제목은 비밀 - 중간에 잠들었다'
  },
]


const reducer = (state, action) => {
  let nextState;
  switch (action.type) {
    case "INIT":
      return action.data
    case "CREATE":
      nextState = [action.data, ...state]
      break;
    case "UPDATE":
      nextState = state.map((item) =>
        String(item.id) == String(action.data.id) ?
          action.data : item
      )
      break;
    case "DELETE":
      nextState = state.filter(
        (item) => String(item.id) !== String(action.id)
      )
      break;

    default: return state
  }
  localStorage.setItem(LS_KEY, JSON.stringify(nextState))
  return nextState
}

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem(THEME_KEY) || 'light'
  })
  const [data, dispatch] = useReducer(reducer, [])
  const idRef = useRef(0)
  const [isDataLoaded, setIsDataLoaded] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(theme == 'dark' ? 'light' : 'dark')
  }
  useEffect(() => {
    const storedData = localStorage.getItem(LS_KEY)

    if (!storedData) {
      localStorage.setItem(LS_KEY, JSON.stringify(mockData))
      dispatch({
        type: "INIT",
        data: mockData
      })
      idRef.current = mockData.length + 1
      setIsDataLoaded(true)
      return
    }
    const parsedData = JSON.parse(storedData)
    if (!Array.isArray(parsedData)) {
      setIsDataLoaded(false)
      true
    }
    let maxId = 0
    parsedData.forEach((item) => {
      if (Number(item.id) > maxId) {
        maxId = Number(item.id)
      }
    })
    idRef.current = maxId + 1;



    dispatch({
      type: "INIT",
      data: parsedData
    })
    setIsDataLoaded(true)
  }, [])


  const onCreate = (createdDate, emotionId, content) => {
    dispatch({
      type: 'CREATE',
      data: {
        id: idRef.current++,
        createdDate,
        emotionId,
        content
      }
    })
  }
  const onUpdate = (id, createdDate, emotionId, content) => {
    dispatch({
      type: "UPDATE",
      data: {
        id,
        createdDate,
        emotionId,
        content
      }
    })
  }
  const onDelete = (id) => {
    dispatch({
      type: "DELETE",
      id
    })
  }

  if (!isDataLoaded) {
    return <div>데이터를 불러오는 중입니다.</div>
  }
  return (
    <ThemeContext.Provider value={{theme,toggleTheme}}>
      <ThemeToggle />

      <DiaryStateContext.Provider value={data}>
        <DiaryDispatchContext.Provider value={{ onCreate, onUpdate, onDelete }}>

          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/new' element={<New />} />
            <Route path='/edit/:id' element={<Edit />} />
            <Route path='/diary/:id' element={<Diary />} />
            <Route path='*' element={<NotFound />} />
          </Routes>
        </DiaryDispatchContext.Provider>
      </DiaryStateContext.Provider>
    </ThemeContext.Provider>

  )
}

export default App
