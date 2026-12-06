import { useState } from 'react';

const TXT = {
  en: {
    sub: 'Royal Town of Johor',
    search: 'Search food, places, hotels…',
    contact: 'Contact Us',
    back: '← Back',
    telegram: 'Open Muar Guide Telegram Bot (@MuarGuideBot)',
  },
  my: {
    sub: 'Bandar Diraja Johor',
    search: 'Cari makanan, tempat, hotel…',
    contact: 'Hubungi Kami',
    back: '← Kembali',
    telegram: 'Buka Bot Telegram Muar Guide (@MuarGuideBot)',
  },
};

export default function Navbar({
  onContact, onNavigate, onSearch, isContactPage,
  isDark, toggleTheme, lang, toggleLang,
}) {
  const x = TXT[lang] || TXT.en;
  const [q, setQ] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(q);
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        
        {/* Brand */}
        <a
          className="brand"
          href="#top"
          onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('home'); }}
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}
        >
          {/* KOTAK HIJAU LOGO DENGAN ZOOM EFFECT */}
          <div style={{
            width: '55px',   // Saiz kotak dibesarkan
            height: '55px',
            background: 'var(--green-800)', 
            borderRadius: '12px', 
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden', // Memastikan gambar tak terkeluar dari kotak
            boxShadow: '0 2px 6px rgba(0,0,0,0.25)'
          }}>
            <img 
              src="/logo.png" 
              alt="Muar Tour Assistance Logo" 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'contain',
                // ZOOM GAMBAR: Tukar nombor ini jika mahu lebih besar/kecil
                transform: 'scale(1.8)' 
              }} 
            />
          </div>
          
          <span className="brand-words" style={{ display: 'flex', flexDirection: 'column' }}>
            <span className="brand-text" style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--green-900)' }}>
              Muar Tour Assistance
            </span>
            <span className="brand-sub" style={{ fontSize: '0.7rem', color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {x.sub}
            </span>
          </span>
        </a>

        {/* Search + Telegram Bot Link */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: '1 1 auto', maxWidth: '480px' }}>
          <form className="nav-search" onSubmit={submit} role="search" style={{ flex: 1, margin: 0 }}>
            <span aria-hidden="true">🔍</span>
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={x.search}
              aria-label="Search"
            />
          </form>

          <a
            href="https://t.me/MuarGuideBot"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={x.telegram}
            title={x.telegram}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: '#229ED9',
              color: '#ffffff',
              flexShrink: 0,
              textDecoration: 'none',
              boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
            }}
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
            </svg>
          </a>
        </div>

        {/* Controls */}
        <div className="nav-controls">
          <div className="segmented-control" role="group" aria-label="Language">
            <button className={lang === 'my' ? 'active' : ''} onClick={() => lang !== 'my' && toggleLang()}>BM</button>
            <button className={lang === 'en' ? 'active' : ''} onClick={() => lang !== 'en' && toggleLang()}>ENG</button>
          </div>

          <div className="segmented-control" role="group" aria-label="Theme">
            <button className={!isDark ? 'active' : ''} onClick={() => isDark && toggleTheme()}>Light</button>
            <button className={isDark ? 'active' : ''} onClick={() => !isDark && toggleTheme()}>Dark</button>
          </div>

          <button
            className="nav-cta"
            onClick={() => (isContactPage ? onNavigate && onNavigate('home') : onContact())}
          >
            {isContactPage ? x.back : x.contact}
          </button>
        </div>
      </div>
    </header>
  );
}