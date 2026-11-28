import React from 'react';
import BrandImage from './BrandImage';
import { IMAGES } from '../constants';

const Spaces: React.FC = () => {
  return (
    <section className="s-section s-section--white" id="space">
      <div className="s-wrap">
        <div className="s-head">
          <span className="s-eyebrow">SPACE</span>
          <h2 className="s-h2">
            치료에만 집중할 수 있는
            <br />
            조용한 공간
          </h2>
          <p className="s-lead">
            기다리는 시간과 치료받는 시간 모두 편안하도록, 대기 공간과 치료실을 나눠 두었습니다.
          </p>
        </div>

        <div className="s-gallery">
          <figure className="s-shot s-shot--main">
            <BrandImage
              image={IMAGES.lounge}
              alt="수케어재활센터 상담·접수 데스크 — 밝은 우드 데스크와 화분, 자연광"
              sizes="(max-width: 900px) 100vw, 640px"
              className="w-full h-full object-cover"
            />
            <figcaption className="s-shot__cap">
              <b>라운지 · 접수</b>
              <span>상담과 대기를 위한 독립 공간</span>
            </figcaption>
          </figure>

          <figure className="s-shot">
            <BrandImage
              image={IMAGES.gait}
              alt="보행 훈련실 — 거울 벽과 블루 라인 보행로, 노란 미니허들"
              sizes="(max-width: 900px) 100vw, 520px"
              className="w-full h-full object-cover"
            />
            <figcaption className="s-shot__cap">
              <b>보행 훈련실</b>
              <span>거울과 미니허들로 걷기 동작 확인</span>
            </figcaption>
          </figure>

          <figure className="s-shot">
            <BrandImage
              image={IMAGES.hero}
              alt="1:1 치료실 — 창가의 네이비 치료대"
              sizes="(max-width: 900px) 100vw, 520px"
              className="w-full h-full object-cover"
            />
            <figcaption className="s-shot__cap">
              <b>1:1 치료실</b>
              <span>한 사람에게 집중하는 1:1 공간</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Spaces;
