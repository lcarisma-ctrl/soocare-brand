import React, { useEffect, useState } from 'react';
import { Menu, X, Phone, Calendar, ChevronRight } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { INSTITUTION_INFO } from '../constants';

const NAV_LINKS = [
  { name: '센터 소개', hash: 'about' },
  { name: '재활 프로그램', hash: 'programs' },
  { name: '센터 공간', hash: 'space' },
  { name: '회복 사례', hash: 'stories' },
  { name: '치료진', hash: 'staff' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const goToSection = (e: React.MouseEvent, hash: string) => {
    e.preventDefault();
    setIsOpen(false);

    if (!isHome) {
      navigate(`/#${hash}`);
      return;
    }

    const element = document.getElementById(hash);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${hash}`);
    }
  };

  return (
    <>
    <header className="s-header">
      <div className="s-wrap s-header__inner">
        <Link to="/" className="s-brand" aria-label="수케어재활센터 홈">
          <span className="s-brand__mark" aria-hidden="true">
            수
          </span>
          <span>
            <span className="s-brand__name">수케어재활센터</span>
            <span className="s-brand__en">SUCARE REHABILITATION CENTER</span>
          </span>
        </Link>

        <nav className="s-nav" aria-label="주요 메뉴">
          {NAV_LINKS.map((link) => (
            <a
              key={link.hash}
              href={isHome ? `#${link.hash}` : `/#${link.hash}`}
              className="s-nav__link"
              onClick={(e) => goToSection(e, link.hash)}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="s-header__right">
          <a href={INSTITUTION_INFO.telHref} className="s-header__tel" aria-label={`전화 상담 ${INSTITUTION_INFO.tel}`}>
            <Phone size={17} strokeWidth={2.2} aria-hidden="true" />
            <span>{INSTITUTION_INFO.tel}</span>
          </a>

          <a
            href={isHome ? '#contact' : '/#contact'}
            className="s-btn s-btn--primary s-header__cta"
            onClick={(e) => goToSection(e, 'contact')}
          >
            <Calendar size={16} aria-hidden="true" />
            상담 예약
          </a>

          <button
            type="button"
            className="s-burger"
            aria-label={isOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((v) => !v)}
          >
            {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>

      {isOpen && (
        <div className="s-drawer" role="dialog" aria-modal="true" aria-label="메뉴">
          <button type="button" className="s-drawer__scrim" aria-label="메뉴 닫기" onClick={() => setIsOpen(false)} />
          <div className="s-drawer__panel">
            <div className="s-drawer__top">
              <span className="s-brand">
                <span className="s-brand__mark" aria-hidden="true">
                  수
                </span>
                <span className="s-brand__name">수케어재활센터</span>
              </span>
              <button type="button" className="s-drawer__close" aria-label="메뉴 닫기" onClick={() => setIsOpen(false)}>
                <X size={22} aria-hidden="true" />
              </button>
            </div>

            {NAV_LINKS.map((link) => (
              <a
                key={link.hash}
                href={isHome ? `#${link.hash}` : `/#${link.hash}`}
                className="s-drawer__link"
                onClick={(e) => goToSection(e, link.hash)}
              >
                {link.name}
                <ChevronRight size={18} color="#5B6876" aria-hidden="true" />
              </a>
            ))}

            <div className="s-drawer__cta">
              <a href={INSTITUTION_INFO.telHref} className="s-btn s-btn--ghost s-btn--lg">
                <Phone size={17} aria-hidden="true" />
                {INSTITUTION_INFO.tel}
              </a>
              <a
                href={isHome ? '#contact' : '/#contact'}
                className="s-btn s-btn--primary s-btn--lg"
                onClick={(e) => goToSection(e, 'contact')}
              >
                <Calendar size={17} aria-hidden="true" />
                상담 예약하기
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
