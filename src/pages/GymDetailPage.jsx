// src/pages/GymDetailPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom'; // 1. useParams, Link import
import axios from 'axios';

function GymDetailPage() {
  // 2. useParams() 훅을 사용해 URL에 포함된 'id' 값을 가져옵니다.
  const { id } = useParams(); 

  const [gym, setGym] = useState(null); // 3. 체육관 1개의 정보를 저장할 state
  const [error, setError] = useState('');

  useEffect(() => {
    // 4. 페이지가 로드되거나, id값이 바뀔 때마다 API 호출
    const fetchGymDetail = async () => {
      try {
        // 5. 백엔드의 상세 정보 API (/api/gyms/{id}) 호출
        const response = await axios.get(`http://127.0.0.1:8000/api/gyms/${id}/`);
        setGym(response.data); // state에 저장
      } catch (err) {
        console.error('체육관 상세 정보 로딩 실패:', err);
        setError('정보를 불러올 수 없습니다.');
      }
    };

    fetchGymDetail();
  }, [id]); // 6. id가 변경될 때마다 이 useEffect를 다시 실행

  // 7. 로딩 중일 때 표시할 화면
  if (error) {
    return <p style={{ color: 'red' }}>{error}</p>;
  }
  if (!gym) {
    return <p>로딩 중...</p>;
  }

  // 8. 로딩 완료 후 표시할 화면
  return (
    <div>
      <Link to="/">&larr; 목록으로 돌아가기</Link> {/* 9. 홈으로 가는 링크 */}
      <h2>{gym.name}</h2>
      <p><strong>주소:</strong> {gym.address}</p>
      <p><strong>전화번호:</strong> {gym.phone_number}</p>
      <p>{gym.description}</p>

      <hr />

      <h3>코트 목록</h3>
      {/* 10. 백엔드가 보내준 코트 목록을 순회하며 표시 */}
      <ul>
        {gym.courts.map(court => (
          <li key={court.id}>
            <strong>{court.name}</strong> - {court.description || '설명 없음'}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default GymDetailPage;