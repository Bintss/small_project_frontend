// src/pages/SignupPage.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function SignupPage() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState(''); // 이름(name) 필드 추가
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSignup = async () => {
    setError(''); // 에러 초기화

    try {
      // 1. 백엔드의 회원가입 API 호출
      await axios.post('http://127.0.0.1:8000/api/users/signup/', {
        email: email,
        name: name, // 이름(name)도 함께 전송
        password: password,
      });

      // 2. 회원가입 성공!
      alert('회원가입에 성공했습니다! 로그인 페이지로 이동합니다.');

      // 3. 로그인 페이지로 이동
      navigate('/login');

    } catch (err) {
      // 4. 회원가입 실패
      console.error('회원가입 실패:', err);
      if (err.response && err.response.data) {
        // (예: "이미 존재하는 이메일입니다." 같은 백엔드 에러 메시지 표시)
        setError(JSON.stringify(err.response.data));
      } else {
        setError('회원가입 중 오류가 발생했습니다.');
      }
    }
  };

  return (
    <div>
      <h2>회원가입</h2>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="이메일"
      />
      <br />
      <input
        type="text" // 이름(name) 필드
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="이름"
      />
      <br />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="비밀번호"
      />
      <br />
      <button onClick={handleSignup}>가입하기</button>

      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}

export default SignupPage;