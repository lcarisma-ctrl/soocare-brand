import React from 'react';
import { STORIES } from '../constants';

const RecoveryStories: React.FC = () => {
  return (
    <section className="s-section s-section--canvas" id="stories">
      <div className="s-wrap">
        <div className="s-head">
          <span className="s-eyebrow">RECOVERY</span>
          <h2 className="s-h2">숫자로 남은 회복 기록</h2>
          <p className="s-lead">
            초진 때 측정한 값과 지금의 값을 비교합니다. 아래는 환자분 동의를 받아 정리한 사례입니다.
          </p>
        </div>

        <div className="s-cases">
          {STORIES.map((story) => (
            <article className="s-case" key={story.id}>
              <span className="s-case__tag">{story.tag}</span>
              <h3>{story.title}</h3>
              <p className="s-case__sub">{story.patient}</p>

              <dl className="s-metric">
                {story.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt>{metric.label}</dt>
                    <dd>
                      <em>{metric.before}</em>
                      <span aria-hidden="true">→</span>
                      <b>{metric.after}</b>
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="s-case__quote">{story.quote}</p>
            </article>
          ))}
        </div>

        <p className="s-caption" style={{ marginTop: 18 }}>
          * 회복 정도와 기간은 발병 시기, 수술 부위, 건강 상태에 따라 개인차가 있습니다.
        </p>
      </div>
    </section>
  );
};

export default RecoveryStories;
