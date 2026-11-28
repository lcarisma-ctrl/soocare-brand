import React from 'react';
import { STAFF } from '../constants';

const Staff: React.FC = () => {
  return (
    <section className="s-section s-section--white" id="staff">
      <div className="s-wrap">
        <div className="s-head">
          <span className="s-eyebrow">TEAM</span>
          <h2 className="s-h2">한 환자를 함께 보는 7명</h2>
          <p className="s-lead">
            담당 치료사가 1:1로 치료하고, 필요하면 같은 센터의 다른 치료사가 함께 봅니다. 사진과 소개는
            상담 시 자세히 안내해 드립니다.
          </p>
        </div>

        <div className="s-staff">
          {STAFF.map((person) => (
            <article className="s-person" key={person.id}>
              <span className="s-person__initial" aria-hidden="true">
                {person.name.slice(0, 1)}
              </span>
              <h3>{person.name}</h3>
              <p className="s-person__role">{person.title}</p>
              <p>
                <strong style={{ color: 'var(--ink-2)', fontWeight: 600 }}>{person.specialty}</strong>
                <br />
                {person.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Staff;
