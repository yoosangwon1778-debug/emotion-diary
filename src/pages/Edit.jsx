import React from 'react'
import { useParams } from 'react-router-dom'
const Edit = () => {
    const params = useParams()

    
    return (
    <div>{params.id}의 Edit 페이지</div>
  )
}

export default Edit