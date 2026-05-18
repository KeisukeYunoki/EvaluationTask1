import React, { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import '../Style/EditPage.css'

function EditPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const addData = location.state || {};
    const [isbnCode, setIsbnCode] = useState(addData.isbnCode || '');
    const [bookNm, setBookNm] = useState(addData.bookNm || '');
    const [bookKana, setBookKana] = useState(addData.bookKana || '');
    const [price, setPrice] = useState(addData.price || '');
    const [issueDate, setIssueDate] = useState(addData.issueDate || '');
    const janCode = addData.janCode;
    const createdAt = addData.createdAt;

    const [updatedAt, setUpdatedAt] = useState();
    const URL = `http://localhost:8080/api/book/update`


    const handleRegister = async (e) => {
        const res = await fetch(URL, {
            method: "PUT",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                janCode,
                isbnCode,
                bookNm,
                bookKana,
                price,
                issueDate,
                createdAt
            }),
        });
        navigate("/")
    }

  return (
    <div>
        <div>
            <div className='item'>
                <div>JANコード</div>
                <div>{janCode}</div>            
            </div>
            <div className='item'>
                <div>ISBNコード</div>
                <label 
                    >
                        <input
                            name='myInput'
                            value={isbnCode}
                            onChange={(e) => setIsbnCode(e.target.value)}
                            className='custom-input'
                        />
                </label> 
            </div>
            <div className='item'>
                <div>書籍名称</div>          
                <label 
                    >
                        <input
                            name='myInput'
                            value={bookNm}
                            onChange={(e) => setBookNm(e.target.value)}
                            className='custom-input'
                        />
                </label> 
            </div>
            <div className='item'>
                <div>書籍名称カナ</div>         
                <label 
                    >
                        <input
                            name='myInput'
                            value={bookKana}
                            onChange={(e) => setBookKana(e.target.value)}
                            className='custom-input'
                        />
                </label> 
            </div>
            <div className='item'>
                <div>価格</div>
                <label 
                    >
                        <input
                            name='myInput'
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            className='custom-input'
                        />
                </label>                               
            </div>   
            <div className='item'>
                <div>発行日</div>
                <label 
                    >
                        <input
                            name='myInput'
                            type='date'
                            value={issueDate}
                            onChange={(e) => setIssueDate(e.target.value)}
                            className='custom-input'
                        />
                </label> 
            </div>   
            <div className='item'>
                <div>登録日時</div> 
                <div>{createdAt}</div>
            </div>
        </div>
        <button onClick={handleRegister}>
            登録
        </button>
    </div>
  )
}

export default EditPage