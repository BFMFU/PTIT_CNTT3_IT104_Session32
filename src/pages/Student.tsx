import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
interface User {
  id: number;
  name: string;
  email: string;
}
export default function Student() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const result: any = useSelector((data) => {
    return data;
  });
  const dispatch = useDispatch();
  const addUser = () => {
    const newUser:User={
        id:result.users.users.length+1,
        name:name,
        email:email
    }
    dispatch({
      type: "ADD",
      payload: newUser,
    });
  };
  
  return (
    <div>
      <h1>Quản lý sinh viên</h1>
      <input type="text" placeholder="Nhập tên sinh viên" onChange={(e)=>setName(e.target.value)}/>
      <input type="email" placeholder="Nhập email sinh viên" onChange={(e)=>setEmail(e.target.value)}/>
      <button onClick={addUser}>Thêm sinh viên</button>
      <ul>
        {result.users.users.map((item: User, index: any) => (
          <li key={index}>
            Tên sinh viên: {item.name} | Email: {item.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
