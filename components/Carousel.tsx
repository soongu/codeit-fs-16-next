// ~/instagram-next/components/Carousel.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight, FaHeart } from "react-icons/fa6";
import styles from "./Carousel.module.scss";

interface CarouselProps {
  imageUrls: string[];
  alt: string;
  isFirst?: boolean;
  onImageDoubleClick?: () => void;
}

const Carousel = ({
  imageUrls,
  alt,
  isFirst,
  onImageDoubleClick,
}: CarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showHeart, setShowHeart] = useState(false);

  // 첫 장보다 앞이나 마지막 장보다 뒤로는 가지 않는다.
  const goToSlide = (index: number) => {
    if (index < 0 || index >= imageUrls.length) return;
    setCurrentIndex(index);
  };

  // 사진을 두 번 누르면 하트가 0.8초 동안 커졌다 사라진다.
  // 두 번 눌렀을 때 할 일을 받지 않았으면(만들기 모달의 미리보기) 아무 일도 하지 않는다.
  const handleDoubleClick = () => {
    if (!onImageDoubleClick) return;

    onImageDoubleClick();
    setShowHeart(true);
    setTimeout(() => setShowHeart(false), 800);
  };

  return (
    <div className={styles.carouselContainer}>
      <div
        className={styles.carouselTrack}
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
        {imageUrls.map((imageUrl, index) => (
          <div
            key={index}
            className={styles.carouselSlide}
            onDoubleClick={handleDoubleClick}>
            <Image
              src={imageUrl}
              alt={alt}
              width={600}
              height={600}
              loading={isFirst && index === 0 ? 'eager' : 'lazy'}
            />
          </div>
        ))}
      </div>

      {/* 큰 하트는 움직이는 트랙이 아니라 컨테이너 안에 하나만 둔다 — 그래야 몇 번째 사진이든 가운데에 뜬다. */}
      {showHeart && <FaHeart className={styles.doubleClickHeart} />}

      {imageUrls.length > 1 && (
        <>
          <button
            className={`${styles.carouselButton} ${styles.prev}`}
            onClick={() => goToSlide(currentIndex - 1)}
            style={{ display: currentIndex === 0 ? 'none' : 'flex' }}>
            <FaChevronLeft />
          </button>

          <button
            className={`${styles.carouselButton} ${styles.next}`}
            onClick={() => goToSlide(currentIndex + 1)}
            style={{
              display: currentIndex === imageUrls.length - 1 ? 'none' : 'flex',
            }}>
            <FaChevronRight />
          </button>

          <div className={styles.indicators}>
            {imageUrls.map((_, index) => (
              <span
                key={index}
                className={`${styles.indicator} ${currentIndex === index ? styles.active : ''}`}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Carousel;
