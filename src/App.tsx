import React, { useEffect } from "react";
import Counter from "./pages/Counter";
import Student from "./pages/Student";
import Profile from "./pages/Profile";
import RandomNumber from "./pages/RandomNumber";
import ChangeState from "./pages/ChangeState";
import Background from "./pages/Background";
import Register from "./pages/Register";
import { BrowserRouter, createBrowserRouter, Route, Router, RouterProvider, Routes } from "react-router-dom";
import Login from "./pages/Login";
import "./App.css"
import { useSelector } from "react-redux";

export default function App() {
  /*
  1. cài npm i react-redux redux
  2. Tạo các hàm reducer
  3. Tạo rootReducer
  4. Tạo kho dữ liệu: const store= createStore(rootReducer)
  5. Cung cấp cho toàn bộ ứng dụng
  <Provider store={store}>
  ***********************
  6. Muốn lấy dữ liệu trong kho ứng dụng REDUX => dùng useSelector
  7. Khi muốn cập nhật state mới thì phải truyền action lên để các hàm reducer xử lý
  const dispatch=useDispatch("INCREASE");
  {dispatch:
    type:"INCREASE"
  }
    TRONG HÀM REDUCER PHẢI TÍNH TOÁN TRẢ VỀ STATE MỚI
  */
 const router=createBrowserRouter([
  {
    path:"/",
    element:<Register></Register>
  },
  {
    path:"/login",
    element:<Login></Login>
  }
 ]);
 const auth = useSelector((state: any) => state.auth);

  useEffect(() => {
    if (auth.isLoggedIn) {
      console.log('User đã đăng nhập với email:', auth.email);
    }
  }, [auth]);
  return (
    <div>
      <h1>REDUX</h1>
      {/* <Student/> */}
      {/* <Profile/> */}
      {/* <Counter/> */}
      {/* <RandomNumber/> */}
      {/* <ChangeState/> */}
      {/* <Background/> */}
      <RouterProvider router={router}> </RouterProvider>
    </div>
  );
}
