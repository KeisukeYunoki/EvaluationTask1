import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import '../Style/EditPage.css'

function EditPage() {
    const location = useLocation();
    const { janCode, isbnCode, bookNm, bookKana, price, issueDate, createdAt } = location.state || {};
    const [updatedAt, setUpdatedAt] = useState()

    const handleRegister = async (e) => {
        await fetchJson("", {
            method: "POST",
            body: JSON.stringify({
                janCode,
                isbnCode,
                bookNm,
                bookKana,
                price,
                issueDate,
                createdAt
            })
        });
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
                            defaultValue={isbnCode}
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
                            defaultValue={bookNm}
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
                            defaultValue={bookKana}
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
                            defaultValue={price}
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
                            defaultValue={issueDate}
                            className='custom-input'
                        />
                </label> 
            </div>   
            <div className='item'>
                <div>登録日時</div> 
                <label 
                    >
                        <input
                            name='myInput'
                            defaultValue={createdAt}
                            className='custom-input'
                        />
                </label> 
            </div>
        </div>
        <button>
            登録
        </button>
    </div>
  )
}

export default EditPage