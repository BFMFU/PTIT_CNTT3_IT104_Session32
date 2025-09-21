import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

export default function Counter() {
    const result:any=useSelector((data)=>{
        return data;
    })
    const dispatch= useDispatch();
    const increase3=()=>{
        dispatch({
            type:"INCREASE",
            payload:3,
        })
    }
    const increase=()=>{
        dispatch({
            type:"INCREASE",
        })
    }
    const decrease=()=>{
        dispatch({
            type:"DECREASE"
        })
    }
  return (
    <div>
        <h1>
            Ứng dụng đếm số
            <p>Giá trị số biến đếm: {result.counter.counter}</p>
            <button onClick={increase}>Tăng</button>
            <button onClick={increase3}>Tăng 3</button>
            <button onClick={decrease}>Giảm</button>
        </h1>
    </div>
  )
}
