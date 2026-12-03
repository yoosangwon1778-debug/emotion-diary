
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Diary from './pages/Diary'
import Edit from './pages/Edit'
import Home from './pages/Home'
import New from './pages/New'
import NotFound from './pages/Notfound'
import Header from './components/Header'
import Button from './components/Button'
import { createContext, useEffect, useReducer, useRef, useState } from 'react'

export const DiaryStateContext = createContext()
export const DiaryDispatchContext = createContext()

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
  {id: 3,
    createdDate: new Date("2026-11-07").getTime(),
    emotionId: 5,
    content: '[영화] 제목은 비밀 - 중간에 잠들었다'
  }
]
const reducer = (state, action) => {
  switch (action.type) {
    case "INIT":
      return action.data
    case "CREATE":
      return [action.data, ...state]
    case "UPDATE":
      return state.map((item) =>
        String(item.id) == String(action.data.id) ?
          action.data : item
      )
    case "DELETE":
      return state.filter(
        (item) => String(item.id) !== String(action.id)
      )
    default: return state
  }
}

function App() {
  const [data, dispatch] = useReducer(reducer, mockData)
  const idRef = useRef(3)
  const [isDataLoaded, setIsDataLoaded] = useState(false)
  useEffect(() => {
    dispatch({
      type: "INIT",
      data: mockData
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

    <DiaryStateContext.Provider value={data}>
      <DiaryDispatchContext.Provider value={{onCreate,onUpdate,onDelete}}>

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/new' element={<New />} />
          <Route path='/edit/:id' element={<Edit />} />
          <Route path='/diary/:id' element={<Diary />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </DiaryDispatchContext.Provider>
    </DiaryStateContext.Provider>

  )
}

export default App
