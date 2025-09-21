
import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';


const Login: React.FC = () => {
  const account = useSelector((state: any) => state.account);
  const dispatch = useDispatch();

  const [email, setEmail] = useState(account.email || '');
  const [password, setPassword] = useState(account.password || '');

  const handleLogin = () => {
    if (email === account.email && password === account.password) {
      dispatch({ type: 'LOGIN', payload: { email } });
      alert('Đăng nhập thành công!');
    } else {
      alert('Sai thông tin!');
    }
  };

  return (
    <div className="form-container">
      <h2>Đăng nhập</h2>
      <input
        type="email"
        placeholder="Nhập email..."
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Nhập mật khẩu..."
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Đăng nhập</button>
    </div>
  );
};

export default Login;
