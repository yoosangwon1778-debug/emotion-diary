import React from 'react'
import './DiaryList.css'
import DiaryItem from './DiaryItem'
import Button from './Button'

const DiaryList = ({ data }) => {
    return (
        <div className='DiaryList'>
            <div className="menu-bar">
                <select>
                    <option value="">최신순</option>
                    <option value="">오래된순</option>
                </select>
                <Button text="새 일기 쓰기" type="POSITIVE" />
            </div>
            <div className="list-wrapper">
                {data.map((item)=>(

                <DiaryItem key={item.id} {...item} />
                ))}
            </div>

        </div>
    )
}

export default DiaryList
