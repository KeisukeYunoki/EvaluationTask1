import React, { useEffect, useState } from 'react'
import '../Style/ListPage.css'
import { useNavigate } from 'react-router-dom';

function ListPage() {
    const [data, getData] = useState([])
    const URL = `http://localhost:8080/api/book/getList`;

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = () => {
        fetch(URL)
            .then((res) =>
                res.json())

            .then((response) => {
                console.log(response);
                getData(response);
            })
    }

    const [janCode, setJanCode] = useState(fetchData);
    const [selectedJanCode, setSelectedJanCode] = useState(null);
    const navigate = useNavigate();

    const handleRowClick = (item) => {
        setSelectedJanCode(item.janCode);
        console.log(`Selected ID: ${item.janCode}`)
        navigate("/edit", { state: {janCode: item.janCode, isbnCode: item.isbnCode, bookNm: item.bookNm, bookKana: item.bookKana, price: item.price, issueDate: item.issueDate, createdAt: item.createdAt}})
    }
  return (
    <div>
        <div>ListPage</div>
        <table>
            <thead>
                <tr>
                    <th>JANコード</th>
                    <th>ISBNコード</th>
                    <th>書籍名称</th>
                    <th>書籍名称カナ</th>
                    <th>価格</th>
                    <th>発行日</th>
                    <th>登録日時</th>
                    <th>更新日時</th>
                </tr>
            </thead>
            <tbody>
                {data.map((item, i) => (
                    <tr 
                        key={i}
                        onClick={() => handleRowClick(item)}
                        className={selectedJanCode === item.janCode ? 'selected' : ''}
                    >
                        <td>{item.janCode}</td>
                        <td>{item.isbnCode}</td>
                        <td>{item.bookNm}</td>
                        <td>{item.bookKana}</td>
                        <td>{item.price}</td>
                        <td>{item.issueDate}</td>
                        <td>{item.createdAt}</td>
                        <td>{item.updatedAt}</td>
                    </tr>
                ))}
            </tbody>
        </table>

    </div>
  )
}

export default ListPage