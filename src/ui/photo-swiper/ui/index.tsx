import { useState, useEffect, useRef, useCallback, FC } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import '@fancyapps/ui/dist/fancybox/fancybox.css';
import { Fancybox } from '@/ui/fancybox';
import {
  Emoji,
  NoPhotos,
  Photo,
  PhotoPlaceholder,
} from '@/features/card-swiper/ui/styled';
import { modalCardHeight } from '@/ui/person-card/ui/styled';
import { IPerson } from '@/shared/types/matching';
import styled from 'styled-components';

interface PhotoSwiperProps {
  person: IPerson;
  isModalMode?: boolean;
  hasReducedHeight?: boolean;
}

export const PhotoSwiper: FC<PhotoSwiperProps> = ({
  person,
  isModalMode = false,
  hasReducedHeight = false,
}) => {
  const [preloadedPhotos, setPreloadedPhotos] = useState<string[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const sliderRef = useRef(null);

  const handlePrev = useCallback(() => {
    if (!sliderRef.current) return;
    (
      sliderRef.current as { swiper: { slidePrev: () => void } }
    ).swiper.slidePrev();
  }, []);

  const handleNext = useCallback(() => {
    if (!sliderRef.current) return;
    (
      sliderRef.current as { swiper: { slideNext: () => void } }
    ).swiper.slideNext();
  }, []);

  const handleSlideChange = useCallback((swiper: any) => {
    setActiveIndex(swiper.realIndex);
  }, []);

  useEffect(() => {
    const preloadImages = async () => {
      const loadedPhotos: string[] = [];
      const loadImage = (src: string) =>
        new Promise<void>((resolve, reject) => {
          if (typeof window !== 'undefined') {
            const img = new Image();
            img.onload = () => {
              loadedPhotos.push(src);
              resolve();
            };
            img.onerror = reject;
            img.src = src;
          }
        });

      try {
        await Promise.all(
          person.photos.map(photo => loadImage(photo.photo ?? photo)),
        );
        setPreloadedPhotos(loadedPhotos);
      } catch (error) {
        console.error('Error preloading images:', error);
      }
    };

    if (person.photos?.length) {
      preloadImages();
    } else {
    }
  }, [person.photos]);

  const galleryOptions = {
    Carousel: {
      infinite: true,
    },
    Images: {
      initialSize: 'fit',
      zoom: false,
    },
    Thumbs: {
      type: 'classic',
    },
    Toolbar: {
      display: {
        middle: [],
        right: ['close'],
      },
    },
  };

  if (!person.photos || preloadedPhotos.length < 1) {
    return (
      <PhotoPlaceholder
        $hasReducedHeight={hasReducedHeight}
        $isModalMode={isModalMode}>
        <NoPhotos>
          Загрузка <Emoji>😴</Emoji>
        </NoPhotos>
      </PhotoPlaceholder>
    );
  }

  return (
    <Fancybox
      options={galleryOptions}
      style={{
        pointerEvents: 'none',
        width: '100vw !important',
        height: modalCardHeight,
        objectFit: 'cover',
      }}>
      <Swiper
        spaceBetween={10}
        slidesPerView={1}
        modules={[Pagination, Navigation]}
        ref={sliderRef}
        className={isModalMode ? 'swiper-modal' : 'swiper'}
        loop
        onSlideChange={handleSlideChange}
        allowTouchMove={false}>
        {person.photos.map((photo, index) => (
          <SwiperSlide
            style={{ width: '100%', position: 'relative' }}
            key={index}>
            <Photo
              src={photo.photo ?? photo}
              data-fancybox={person.userId}
              alt="Фото"
              width="3000"
              height="4000"
              quality={100}
              priority
              $isModalMode={isModalMode}
              $hasReducedHeight={hasReducedHeight}
              onClick={e => {
                e.stopPropagation();
                e.preventDefault();
              }}
            />

            <div
              onClick={e => {
                e.stopPropagation();
                e.preventDefault();
                handlePrev();
              }}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '50%',
                height: '100%',
                cursor: 'pointer',
              }}
            />

            <div
              onClick={e => {
                e.stopPropagation();
                e.preventDefault();
                handleNext();
              }}
              style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '50%',
                height: '100%',
                cursor: 'pointer',
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {preloadedPhotos.length > 1 && (
        <PhotoIndicator>
          {person.photos.map((_, index) => (
            <div
              key={index}
              style={{
                width: '100%',
                flex: '1',
                height: '4px',
                borderRadius: '4px',
                backgroundColor:
                  index === activeIndex
                    ? '#ffffff'
                    : 'rgba(255, 255, 255, 0.5)',
                cursor: 'pointer',
              }}
              onClick={() => {
                if (sliderRef.current) {
                  (
                    sliderRef.current as {
                      swiper: { slideTo: (index: number) => void };
                    }
                  ).swiper.slideTo(index);
                }
              }}
            />
          ))}
        </PhotoIndicator>
      )}
    </Fancybox>
  );
};

const PhotoIndicator = styled.div`
  position: absolute;
  top: 16px;
  left: 50%;
  width: calc(100vw - 48px);
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
  z-index: 10;

  @media (min-width: 768px) {
    width: 300px;
  }
`;
