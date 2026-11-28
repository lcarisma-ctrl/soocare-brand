import React from 'react';
import { PROGRAMS } from '../constants';

const Programs: React.FC = () => {
  return (
    <section className="s-section s-section--canvas" id="programs">
      <div className="s-wrap">
        <div className="s-head">
          <span className="s-eyebrow">PROGRAMS</span>
          <h2 className="s-h2">
            지금 필요한 재활부터
            <br />
            한 단계씩 시작합니다
          </h2>
          <p className="s-lead">
            진단명보다 지금 하실 수 있는 동작이 기준입니다. 초진 평가 뒤에 가장 필요한 프로그램부터 시작합니다.
          </p>
        </div>

        <div className="s-programs">
          {PROGRAMS.map((program, index) => {
            const Icon = program.icon;
            return (
              <article className="s-program" key={program.id}>
                <div className="s-program__top">
                  <span className="s-program__icon" aria-hidden="true">
                    <Icon size={21} strokeWidth={1.9} />
                  </span>
                  <span className="s-program__no">0{index + 1}</span>
                </div>
                <h3>{program.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--ink-2)' }}>{program.target}</p>
                <span className="s-program__goal">{program.goal}</span>
                <p>{program.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Programs;
