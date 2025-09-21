import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

export default function ChangeState() {
    const result=useSelector((data:any)=>{        
        return data.company;
    })
    const dispatch=useDispatch();
    const changeState= ()=>{
        dispatch({
            type:"CHANGE"
        })
    }
  return (
    <div>
        <h1>{result.company}</h1>
        <button onClick={changeState}>Change State</button>
    </div>
  )
}
