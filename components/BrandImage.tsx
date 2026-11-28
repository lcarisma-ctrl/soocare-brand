import React from 'react';

type BrandImageData = {
  webp: string;
  jpg: string;
  webp800: string;
  jpg800: string;
};

interface BrandImageProps {
  image: BrandImageData;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/**
 * 프로젝트에 포함된 AI 브랜드 이미지를 webp + jpg 두 벌로 내려줍니다.
 * 외부 호스트에 의존하지 않으므로 깨지지 않습니다.
 */
const BrandImage: React.FC<BrandImageProps> = ({
  image,
  alt,
  sizes = '(max-width: 900px) 100vw, 600px',
  priority = false,
  className,
}) => (
  <picture>
    <source type="image/webp" srcSet={`${image.webp800} 800w, ${image.webp} 1600w`} sizes={sizes} />
    <source type="image/jpeg" srcSet={`${image.jpg800} 800w, ${image.jpg} 1600w`} sizes={sizes} />
    <img
      src={image.jpg}
      alt={alt}
      className={className}
      width={1600}
      height={1067}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
    />
  </picture>
);

export default BrandImage;
