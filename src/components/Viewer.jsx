import React from 'react'
import './Viewer.css'
import { emotionList } from '../util/constants'
import { getEmotionImage } from '../util/getEmotionImage'
const Viewer = ({ emotionId, content }) => {

    const emotionItem = emotionList.find(
        (item) => String(item.emotionId) == String(emotionId)
    )
    return (
        <div className='Viewer'>
            <section className="viewer-img-section">
                <h4>내 평점</h4>
                <div className={`emotion-img-wrapper img-${emotionId}`}>

                    <img src={getEmotionImage(emotionId)} alt={emotionItem.emotionName} />
                <div>
                    {emotionItem.emotionName}
                </div>
                </div>
            </section>
            <section className="content-section">
                <h4>리뷰 내용</h4>
                <div className="content-wrapper">
                    {content}
                </div>
            </section>
        </div>
    )
}

export default Viewer