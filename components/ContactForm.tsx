import React from 'react';
import { Phone, MapPin, Clock, Car, Calendar, ArrowUpRight, MessageCircle, CheckCircle2 } from 'lucide-react';
import { INSTITUTION_INFO } from '../constants';

/**
 * 정적 호스팅(GitHub Pages)용 상담 섹션.
 *
 * 서버가 없어서 온라인 접수 폼을 그대로 두면 접수가 조용히 실패합니다.
 * 그래서 폼 대신 실제로 연결되는 경로(전화·네이버 예약·문자)를 1차 CTA로 두었습니다.
 * 접수 폼이 다시 필요해지면 Express 서버를 붙여 원래 폼(POST /api/board)을 되살리면 됩니다.
 */
const ContactSection: React.FC = () => {
  return (
    <section className="s-section s-section--white" id="contact">
      <div className="s-wrap">
        <div className="s-head">
          <span className="s-eyebrow">CONTACT</span>
          <h2 className="s-h2">상담 예약</h2>
          <p className="s-lead">
            전화 한 통이면 충분합니다. 진료 중에는 통화가 어려울 수 있으니, 문자를 남겨 주시면 확인 후 연락드립니다.
          </p>
        </div>

        <div className="s-contact">
          <div className="s-form">
            <h3 className="s-h3">이렇게 상담받으실 수 있습니다</h3>
            <p className="s-body" style={{ marginTop: 8, color: 'var(--ink-3)' }}>
              지금 상태와 퇴원 시기, 원하시는 재활 목표를 알려 주시면 담당 치료사가 확인 후 연락드립니다.
            </p>

            <div className="s-cta-stack">
              <a href={INSTITUTION_INFO.telHref} className="s-btn s-btn--primary s-btn--lg s-btn--block">
                <Phone size={18} aria-hidden="true" />
                전화 상담 {INSTITUTION_INFO.tel}
              </a>

              <a
                href={INSTITUTION_INFO.naverBooking}
                target="_blank"
                rel="noopener noreferrer"
                className="s-btn s-btn--ghost s-btn--lg s-btn--block"
              >
                <Calendar size={18} aria-hidden="true" />
                네이버 예약 · 1:1 재활 상담 &amp; 무료 체험
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <a href={INSTITUTION_INFO.smsHref} className="s-btn s-btn--ghost s-btn--lg s-btn--block">
                <MessageCircle size={18} aria-hidden="true" />
                문자로 상담 남기기 {INSTITUTION_INFO.tel}
              </a>
            </div>

            <div className="s-cta-note">
              <p>
                <CheckCircle2 size={16} aria-hidden="true" style={{ flex: 'none', marginTop: 2 }} />
                <span>
                  문자로 남기실 때는 <b>성함·연락처·간단한 상태</b>만 적어 주셔도 됩니다. 통화 가능한 시간대를 함께
                  적어 주시면 더 빠릅니다.
                </span>
              </p>
              <p>
                <CheckCircle2 size={16} aria-hidden="true" style={{ flex: 'none', marginTop: 2 }} />
                <span>
                  온라인 상담 접수 폼은 지금 준비 중입니다. 그동안은 전화·네이버 예약으로 접수해 주세요.
                </span>
              </p>
            </div>

            <p className="s-form__note">
              상담을 위해 받은 성함·연락처·상담 내용은 상담 목적 외에는 사용하지 않으며, 상담이 끝나면 지체 없이
              파기합니다.
            </p>
          </div>

          <div>
            <div className="s-info">
              <div className="s-info__row">
                <span className="s-info__icon" aria-hidden="true">
                  <Phone size={18} />
                </span>
                <div>
                  <h3>전화 상담</h3>
                  <p>
                    <a href={INSTITUTION_INFO.telHref}>{INSTITUTION_INFO.tel}</a>
                    <br />
                    진료 중에는 통화가 어려울 수 있습니다. 문자 남겨 주시면 확인 후 연락드립니다.
                  </p>
                </div>
              </div>

              <div className="s-info__row">
                <span className="s-info__icon" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div>
                  <h3>오시는 길</h3>
                  <p>
                    {INSTITUTION_INFO.address}
                    <br />
                    {INSTITUTION_INFO.addressShort}
                  </p>
                </div>
              </div>

              <div className="s-info__row">
                <span className="s-info__icon" aria-hidden="true">
                  <Clock size={18} />
                </span>
                <div>
                  <h3>진료 시간</h3>
                  <p>
                    {INSTITUTION_INFO.hoursWeekday}
                    <br />
                    {INSTITUTION_INFO.hoursSaturday} · {INSTITUTION_INFO.hoursClosed}
                    <br />
                    {INSTITUTION_INFO.lunchTime}
                  </p>
                </div>
              </div>

              <div className="s-info__row">
                <span className="s-info__icon" aria-hidden="true">
                  <Car size={18} />
                </span>
                <div>
                  <h3>주차</h3>
                  <p>{INSTITUTION_INFO.parking}</p>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gap: 8, marginTop: 20 }}>
              <a
                href={INSTITUTION_INFO.naverBooking}
                target="_blank"
                rel="noopener noreferrer"
                className="s-btn s-btn--ghost s-btn--block"
              >
                <Calendar size={16} aria-hidden="true" />
                네이버로 예약하기
              </a>
              <a
                href={INSTITUTION_INFO.naverPlace}
                target="_blank"
                rel="noopener noreferrer"
                className="s-btn s-btn--ghost s-btn--block"
              >
                <MapPin size={16} aria-hidden="true" />
                네이버 플레이스에서 길 찾기
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
