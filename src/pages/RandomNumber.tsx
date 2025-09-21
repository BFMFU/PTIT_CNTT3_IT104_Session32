import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

export default function RandomNumber() {
    const result:any=useSelector((data)=>{
        return data;
    })
    const dispatch=useDispatch();
    const createRandomNumber=()=>{
        dispatch({
            type:"ADD NUMBER"
        })
    }
  return (
    <div>
        <h1>RandomNumber</h1>
        <p>[{result.number.numbers.map((number:number)=>(` ${number} `))}]</p>
        <button onClick={createRandomNumber}>Create Random Number</button>
    </div>
  )
}
