import React from 'react';
import { Calendar, Phone } from 'lucide-react';
import { STAFF, INSTITUTION_INFO } from '../constants';
import { StaffCareer } from '../types';

const BASE = import.meta.env.BASE_URL;

const careerText = (career: StaffCareer) =>
  [career.period, career.role].filter(Boolean).join(' · ');

/**
 * #staff — 「치료사 소개」 (THERAPISTS)
 * 대표 + 치료사 5명 = 6명. 직종 호칭은 전원 `치료사`(대표만 `대표 치료사`).
 * 사진이 없는 선생님은 얼굴을 만들지 않고 이니셜 모노그램으로 둔다.
 * 데이터는 constants.tsx 의 STAFF 배열 하나만 고치면 된다(황성용 합류 시 항목 추가).
 */
const Staff: React.FC = () => {
  return (
    <section className="s-section s-section--white s-staff-section" id="staff">
      <div className="s-wrap">
        <div className="s-head">
          <span className="s-eyebrow">THERAPISTS</span>
          <h2 className="s-h2">한 사람을, 여섯 명의 치료사가 함께 봅니다</h2>
          <p className="s-lead">
            담당 치료사가 1:1로 60분을 함께합니다. 필요하면 같은 센터의 다른 치료사가 함께 살핍니다.
            대표와 다섯 명, 여섯 명의 경력을 소개합니다.
          </p>
        </div>

        <div className="s-staff">
          {STAFF.map((person) => (
            <article className="s-person" key={person.id}>
              <div className="s-person__media">
                {person.photo ? (
                  <img
                    src={`${BASE}images/therapists/${person.photo}`}
                    alt={`${person.name} ${person.role} — 수케어재활센터`}
                    width={800}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className="s-person__monogram" aria-hidden="true">
                    <span>{person.name.slice(0, 1)}</span>
                  </div>
                )}
              </div>

              <div className="s-person__body">
                <div className="s-person__top">
                  <span className="s-person__index">{person.index}</span>
                  {person.years && <span className="s-person__years">{person.years}</span>}
                </div>
                <h3>{person.name}</h3>
                <p className="s-person__role">
                  {person.role}
                  {person.roleNote ? ` · ${person.roleNote}` : ''}
                </p>
                <p className="s-person__tagline">“{person.tagline}”</p>

                <div className="s-person__career">
                  <span className="s-person__career-label">경력</span>
                  <ul aria-label={`${person.name} 대표 경력`}>
                    {person.careerSummary.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>

                <ul className="s-person__chips" aria-label="전문 분야">
                  {person.specialties.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <details className="s-person__more">
                  <summary aria-label={`${person.name} ${person.role} 약력 보기`}>약력 보기</summary>
                  <dl>
                    <div>
                      <dt>전체 경력</dt>
                      <dd>
                        <ul>
                          {person.careers.map((career) => (
                            <li key={career.org}>
                              {career.org}
                              {careerText(career) && <span className="s-person__meta"> {careerText(career)}</span>}
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                    <div>
                      <dt>면허·교육</dt>
                      <dd>
                        <ul>
                          {person.credentials.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                    {person.intro && (
                      <div>
                        <dt>소개</dt>
                        <dd>{person.intro}</dd>
                      </div>
                    )}
                    {person.message && (
                      <div>
                        <dt>한마디</dt>
                        <dd>“{person.message}”</dd>
                      </div>
                    )}
                  </dl>
                </details>
              </div>
            </article>
          ))}
        </div>

        <div className="s-staff__cta">
          <a
            className="s-btn s-btn--primary"
            href={INSTITUTION_INFO.naverBooking}
            target="_blank"
            rel="noreferrer"
          >
            <Calendar size={17} aria-hidden="true" />
            1:1 재활 상담 예약
          </a>
          <a className="s-btn s-btn--ghost" href={INSTITUTION_INFO.telHref}>
            <Phone size={17} aria-hidden="true" />
            {INSTITUTION_INFO.tel}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Staff;
