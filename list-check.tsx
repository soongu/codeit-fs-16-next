// ~/instagram-next/list-check.tsx
import { useState } from 'react';

// 팔로워 목록과 팔로잉 목록 - 둘 중 하나만 열리고, 닫으면 둘 다 닫힌다
const ListCheck = () => {
  const [openList, setOpenList] = useState<'followers' | 'following' | null>(null);

  return (
    <div>
      <button
        type='button'
        onClick={() => setOpenList('followers')}>
        팔로워
      </button>
      <button
        type='button'
        onClick={() => setOpenList('following')}>
        팔로잉
      </button>
      {openList !== null && (
        <button
          type='button'
          onClick={() => setOpenList(null)}>
          닫기
        </button>
      )}
    </div>
  );
};

export default ListCheck;
