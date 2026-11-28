import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import BrandImage from './BrandImage';
import { FACTS, HERO_PROOF, IMAGES, INSTITUTION_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="s-hero" id="top">
      <div className="s-wrap">
        <div className="s-hero__grid">
          <div>
            <span className="s-badge">
              <i aria-hidden="true" />
              일산 백석동 · 국가 특허 제10-2490501호
            </span>

            <h1 className="s-h1">
              퇴원 후 멈춘 회복,
              <br />
              <span style={{ color: 'var(--brand-deep)' }}>다시 걷는 일상으로.</span>
            </h1>

            <p className="s-lead">
              뇌졸중·수술 후 재활을 <strong style={{ color: 'var(--ink)', fontWeight: 700 }}>1:1 60분 전담</strong>으로
              설계합니다. 균형과 관절, 보행을 매주 측정해 회복을 숫자로 함께 확인합니다.
            </p>

            <div className="s-hero__cta">
              <a href="#contact" className="s-btn s-btn--primary s-btn--lg">
                상담 예약
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a href={INSTITUTION_INFO.telHref} className="s-btn s-btn--ghost s-btn--lg">
                <Phone size={16} aria-hidden="true" />
                {INSTITUTION_INFO.tel}
              </a>
            </div>

            <p className="s-hero__proof">
              {HERO_PROOF.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </p>
          </div>

          <div className="s-hero__media">
            <BrandImage
              image={IMAGES.hero}
              alt="수케어재활센터 1:1 치료실 — 창가 치료대에서 진행하는 1:1 재활"
              sizes="(max-width: 900px) 100vw, 520px"
              priority
              className="w-full h-full object-cover"
            />
            <span className="s-hero__chip">
              <i aria-hidden="true" />
              초진 상담 · 체험 무료
            </span>
          </div>
        </div>
      </div>

      <div className="s-facts">
        <div className="s-wrap s-facts__row">
          {FACTS.map((fact) => (
            <div className="s-fact" key={fact.value}>
              <b>{fact.value}</b>
              <span>{fact.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
