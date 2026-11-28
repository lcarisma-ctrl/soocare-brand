import React, { useState } from 'react';
import { X } from 'lucide-react';
import { INSTITUTION_INFO } from '../constants';

type ModalKey = 'privacy' | 'terms' | 'rights' | 'nonCovered' | null;

const Footer: React.FC = () => {
  const [modal, setModal] = useState<ModalKey>(null);

  return (
    <footer className="s-footer" id="footer">
      <div className="s-wrap">
        <div className="s-footer__top">
          <div>
            <div className="s-footer__brand">
              <span className="s-brand__mark" aria-hidden="true">
                수
              </span>
              <span>
                <b>수케어재활센터</b>
                <span>SUCARE REHABILITATION CENTER</span>
              </span>
            </div>
            <p style={{ color: '#c3ced8' }}>
              퇴원 후 멈춘 회복을 다시 걷는 일상으로.
              <br />
              일산 백석동에서 뇌졸중·수술 후 재활을 1:1로 봅니다.
            </p>
            <p style={{ marginTop: 14, color: '#9fb0bf' }}>
              {INSTITUTION_INFO.patentNumber} · {INSTITUTION_INFO.patentAgency}
            </p>
          </div>

          <div>
            <h3>바로가기</h3>
            <div className="s-footer__links">
              <a href="#programs">재활 프로그램</a>
              <a href="#space">센터 공간</a>
              <a href="#stories">회복 사례</a>
              <a href="#contact">상담 예약</a>
              <a href={INSTITUTION_INFO.naverBooking} target="_blank" rel="noopener noreferrer">
                네이버 예약
              </a>
            </div>
          </div>

          <div>
            <h3>연락처</h3>
            <p style={{ marginTop: 6 }}>
              <a href={INSTITUTION_INFO.telHref} style={{ color: '#fff', fontWeight: 700, fontSize: 17 }}>
                {INSTITUTION_INFO.tel}
              </a>
              <br />
              {INSTITUTION_INFO.address}
              <br />
              {INSTITUTION_INFO.hoursWeekday} · {INSTITUTION_INFO.hoursSaturday}
            </p>
          </div>
        </div>

        <div className="s-footer__legal">
          <span>상호 {INSTITUTION_INFO.name}</span>
          <span>대표 {INSTITUTION_INFO.representative}</span>
          <span>사업자등록번호 {INSTITUTION_INFO.businessNo}</span>
          <span>신고번호 {INSTITUTION_INFO.licenseNo}</span>
          <span>개인정보보호책임자 {INSTITUTION_INFO.representative}</span>
          <span>
            주소 {INSTITUTION_INFO.address}
          </span>
        </div>

        <div className="s-footer__bottom">
          <p>© 2026 SuCare Rehabilitation Center. All rights reserved.</p>
          <div className="s-footer__util">
            <button type="button" onClick={() => setModal('privacy')}>
              개인정보처리방침
            </button>
            <button type="button" onClick={() => setModal('terms')}>
              이용약관
            </button>
            <button type="button" onClick={() => setModal('rights')}>
              환자의 권리와 의무
            </button>
            <button type="button" onClick={() => setModal('nonCovered')}>
              비급여 수가 안내
            </button>
          </div>
        </div>
      </div>

      {modal && (
        <div className="s-modal" role="dialog" aria-modal="true" onClick={() => setModal(null)}>
          <div className="s-modal__panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
              <h3>
                {modal === 'privacy' && '개인정보처리방침'}
                {modal === 'terms' && '이용약관'}
                {modal === 'rights' && '환자의 권리와 의무'}
                {modal === 'nonCovered' && '비급여 진료비용 안내'}
              </h3>
              <button
                type="button"
                onClick={() => setModal(null)}
                aria-label="닫기"
                style={{ width: 44, height: 44, display: 'grid', placeItems: 'center', border: 0, background: 'none', cursor: 'pointer', color: 'var(--ink-3)' }}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {modal === 'privacy' && (
              <div>
                <p><strong>1. 수집하는 개인정보 항목</strong><br />성명, 연락처, 상담 분야, 상담 내용</p>
                <p><strong>2. 수집·이용 목적</strong><br />1:1 재활 상담 및 예약 일정 조율</p>
                <p><strong>3. 보유 및 이용 기간</strong><br />상담 완료 후 목적을 달성하면 지체 없이 파기합니다. 관계 법령에 보관 의무가 있는 경우에는 해당 기간 동안 보관합니다.</p>
                <p><strong>4. 동의를 거부할 권리</strong><br />동의하지 않으실 수 있으나, 이 경우 상담을 위한 연락이 제한됩니다.</p>
              </div>
            )}

            {modal === 'terms' && (
              <div>
                <p>본 약관은 {INSTITUTION_INFO.name}(이하 “센터”)가 제공하는 온라인 상담 접수 및 정보 안내 서비스의 이용 조건과 절차를 정합니다.</p>
                <p>센터는 정확한 상담과 안내를 위해 성실히 응하며, 예약 변경·취소는 진료일 전일까지 유선으로 연락 주시기 바랍니다.</p>
              </div>
            )}

            {modal === 'rights' && (
              <div>
                <p><strong>환자의 권리</strong></p>
                <p>1. 적절한 재활 서비스를 받을 권리</p>
                <p>2. 상태와 치료 방법, 예상 결과에 대해 충분히 설명을 듣고 결정할 권리</p>
                <p>3. 진료와 관련된 개인정보와 비밀을 보호받을 권리</p>
                <p><strong>환자의 의무</strong></p>
                <p>1. 치료사의 전문적 판단을 존중하고 정확한 병력 정보를 제공할 의무</p>
                <p>2. 예약 시간을 지키고 변경 시 미리 알릴 의무</p>
              </div>
            )}

            {modal === 'nonCovered' && (
              <div>
                <p>의료법 제45조 및 비급여 진료비용 고지 지침에 따라 주요 비급여 항목을 안내합니다. 정확한 비용은 상담 시 안내드립니다.</p>
                <div style={{ padding: '14px 16px', background: '#f5f7f5', border: '1px solid var(--line)', borderRadius: 12, display: 'grid', gap: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontWeight: 600, color: 'var(--ink)' }}>
                    <span>1:1 뇌신경 맞춤 집중 재활 (60분)</span>
                    <span>120,000원 ~ 150,000원</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontWeight: 600, color: 'var(--ink)' }}>
                    <span>수술 후 관절·척추 재활 (60분)</span>
                    <span>110,000원 ~ 140,000원</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontWeight: 600, color: 'var(--ink)' }}>
                    <span>정밀 보행·바이오메카닉스 평가</span>
                    <span>50,000원</span>
                  </div>
                </div>
                <p style={{ marginTop: 12, fontSize: 14, color: 'var(--ink-3)' }}>* 실손의료보험 적용 여부는 개인 약관에 따라 다르므로 상담 시 안내드립니다.</p>
              </div>
            )}

            <button type="button" className="s-btn s-btn--ghost s-btn--block" onClick={() => setModal(null)}>
              닫기
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;
