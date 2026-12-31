import React from 'react';
import BrandImage from './BrandImage';
import { IMAGES, PILLARS } from '../constants';

const About: React.FC = () => {
  return (
    <section className="s-section s-section--white" id="about">
      <div className="s-wrap s-about">
        <div className="s-about__media">
          <BrandImage
            image={IMAGES.therapy}
            alt="치료사가 발목 보조기를 착용한 회원의 기립 자세를 1:1로 지지하는 장면"
            sizes="(max-width: 900px) 100vw, 480px"
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <span className="s-eyebrow">ABOUT SUCARE</span>
          <h2 className="s-h2" style={{ marginTop: 14 }}>
            재활은 시간이 아니라,
            <br />
            설계입니다.
          </h2>
          <p className="s-body" style={{ marginTop: 16 }}>
            수케어재활센터는 일산 백석동에서 뇌졸중·수술 후 재활을 1:1로 봅니다. 대표 치료사가
            치료 방향을 직접 설계하고, 치료사 여섯 명이 한 사람의 회복을 함께 살핍니다.
          </p>

          <div className="s-pillars">
            {PILLARS.map((pillar, index) => (
              <div className="s-pillar" key={pillar.title}>
                <span className="s-pillar__num">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
