import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { INSTITUTION_INFO, PROCESS_STEPS } from '../constants';

const Patent: React.FC = () => {
  return (
    <section className="s-section s-section--navy" id="patent">
      <div className="s-wrap s-patent">
        <div>
          <div>
            <span className="s-eyebrow">PATENT &amp; PROCESS</span>
          </div>
          <div style={{ marginTop: 18 }}>
            <span className="s-patent__badge">
              <ShieldCheck size={15} aria-hidden="true" />
              {INSTITUTION_INFO.patentNumber} · {INSTITUTION_INFO.patentAgency}
            </span>
          </div>
          <h2>
            감이 아니라
            <br />
            기록으로 이어가는 재활
          </h2>
          <p>
            특허 제10-2490501호 「{INSTITUTION_INFO.patentTitle}」을 근거로, 평가에서 훈련·기록까지 같은
            기준으로 이어갑니다. 달라진 점은 매주 숫자와 리포트로 확인하실 수 있습니다.
          </p>
          <a
            href={INSTITUTION_INFO.naverBooking}
            target="_blank"
            rel="noopener noreferrer"
            className="s-btn s-btn--onnavy"
            style={{ marginTop: 24 }}
          >
            네이버 예약으로 상담 시간 확인
          </a>
        </div>

        <div className="s-steps">
          {PROCESS_STEPS.map((step) => (
            <div className="s-step" key={step.step}>
              <span className="s-step__num">{String(step.step).padStart(2, '0')}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Patent;
