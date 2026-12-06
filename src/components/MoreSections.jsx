import { useState } from 'react';
import { allPlaces } from '../data/muarData';

/* ---------- small EN / BM text dictionary (so you don't need to touch translations.js) ---------- */
const TXT = {
  en: {
    histEyebrow: 'Heritage & Roots',
    histTitle: 'History of Muar',
    histLead:
      'Known officially as Bandar Maharani, Muar is one of Johor’s oldest and most storied riverside settlements—shaped by royal patronage, river trade, and multicultural heritage.',
    histCards: [
      {
        year: '1887',
        title: 'Founding of Bandar Maharani',
        desc: 'Modern Muar was officially opened by Sultan Abu Bakar and named Bandar Maharani ("Town of the Empress") in honour of Sultanah Fatimah.',
      },
      {
        year: '1920s–1930s',
        title: 'Riverside Commerce & Architecture',
        desc: 'Prospering from gambier, pepper, and rubber trade along the Muar River, the town saw iconic pre-war shophouses and Sultan Ibrahim Jamek Mosque take shape.',
      },
      {
        year: '2012',
        title: 'Royal Town of Johor',
        desc: 'Sultan Ibrahim proclaimed Muar as Bandar Maharani Bandar Diraja—the official Royal Town of Johor—recognising its deep historical and cultural significance.',
      },
    ],
    hlTitle: 'Top Picks in Muar', hlSub: 'Hand-picked places to start your trip.', hlBtn: 'Read More',
    evTitle: 'Festivals & Events', evSub: 'Muar comes alive during these seasons. Check local listings for exact dates.',
    gtTitle: 'Getting to Muar', gtSub: 'Approximate driving distances and the best time to visit.',
    from: 'From', dist: 'Distance', time: 'Drive time', best: 'Best time to visit', weather: 'Weather',
    bestDesc: 'Muar is warm all year (about 24–33°C). The drier months, roughly March to September, are best for walking tours. Expect more rain from November to January.',
    note: 'Distances and times are approximate and vary with traffic.',
    faqTitle: 'Frequently Asked Questions', galTitle: 'Photo Gallery',
    folderAll: 'All Folders',
    folderStay: 'Accommodation',
    folderFood: 'Restaurants',
    folderHeritage: 'Heritage',
    folderFestivals: 'Festivals',
    photosLabel: 'photos',
    nlTitle: 'Get Muar travel updates', nlSub: 'Food spots, festivals and trip ideas in your inbox.',
    nlPlace: 'Your email address', nlBtn: 'Subscribe', nlThanks: 'Thank you! You are on the list.',
    catEyebrow: 'Discover', catTitle: 'Explore Muar by Category', catSub: 'Pick what you feel like, from food trails to riverside heritage.',
    viewMore: 'View More', places: 'places', create: 'Create Your Story', journeyEyebrow: 'Find your way', directions: 'Directions',
    catNames: { accommodation: 'Stay', food: 'Food & Drinks', heritage: 'Culture & Heritage' },
  },
  my: {
    histEyebrow: 'Warisan & Asal Usul',
    histTitle: 'Sejarah Muar',
    histLead:
      'Dikenali secara rasmi sebagai Bandar Maharani, Muar merupakan antara petempatan tepi sungai tertua di Johor—dibentuk oleh naungan diraja, perdagangan sungai, dan warisan berbilang budaya.',
    histCards: [
      {
        year: '1887',
        title: 'Pembukaan Bandar Maharani',
        desc: 'Muar moden dibuka secara rasmi oleh Sultan Abu Bakar dan dinamakan Bandar Maharani sempena memuliakan Sultanah Fatimah.',
      },
      {
        year: '1920-an–1930-an',
        title: 'Perdagangan Sungai & Seni Bina',
        desc: 'Berkembang maju melalui perdagangan gambir, lada hitam dan getah di sepanjang Sungai Muar, deretan rumah kedai sebelum perang dan Masjid Jamek Sultan Ibrahim dibina.',
      },
      {
        year: '2012',
        title: 'Bandar Diraja Johor',
        desc: 'Sultan Ibrahim mengisytiharkan Muar sebagai Bandar Maharani Bandar Diraja—Bandar Diraja rasmi Negeri Johor—mengiktiraf nilai sejarah dan budayanya.',
      },
    ],
    hlTitle: 'Pilihan Utama di Muar', hlSub: 'Tempat pilihan untuk memulakan perjalanan anda.', hlBtn: 'Baca Lagi',
    evTitle: 'Perayaan & Acara', evSub: 'Muar meriah pada musim-musim ini. Semak senarai tempatan untuk tarikh tepat.',
    gtTitle: 'Perjalanan ke Muar', gtSub: 'Anggaran jarak pemanduan dan masa terbaik untuk melawat.',
    from: 'Dari', dist: 'Jarak', time: 'Masa memandu', best: 'Masa terbaik melawat', weather: 'Cuaca',
    bestDesc: 'Muar panas sepanjang tahun (sekitar 24–33°C). Bulan yang lebih kering, kira-kira Mac hingga September, sesuai untuk berjalan. Jangkakan lebih banyak hujan dari November hingga Januari.',
    note: 'Jarak dan masa adalah anggaran dan bergantung pada trafik.',
    faqTitle: 'Soalan Lazim', galTitle: 'Galeri Foto',
    folderAll: 'Semua Folder',
    folderStay: 'Penginapan',
    folderFood: 'Restoran',
    folderHeritage: 'Warisan',
    folderFestivals: 'Perayaan',
    photosLabel: 'foto',
    nlTitle: 'Dapatkan kemas kini pelancongan Muar', nlSub: 'Tempat makan, perayaan dan idea perjalanan ke e-mel anda.',
    nlPlace: 'Alamat e-mel anda', nlBtn: 'Langgan', nlThanks: 'Terima kasih! Anda telah didaftarkan.',
    catEyebrow: 'Terokai', catTitle: 'Teroka Muar Mengikut Kategori', catSub: 'Pilih apa yang anda suka, dari jejak makanan hingga warisan tepi sungai.',
    viewMore: 'Lihat Lagi', places: 'tempat', create: 'Cipta Kisah Anda', journeyEyebrow: 'Cari jalan anda', directions: 'Arah',
    catNames: { accommodation: 'Penginapan', food: 'Makanan & Minuman', heritage: 'Budaya & Warisan' },
  },
};

/* ---------- 0. History of Muar + Category tiles ---------- */
const CAT_META = [
  { key: 'food', icon: '🍜', tone: 'tone-a' },
  { key: 'heritage', icon: '🏛️', tone: 'tone-b' },
  { key: 'accommodation', icon: '🏨', tone: 'tone-d' },
];

export function Categories({ onPick, onPlan, lang = 'en' }) {
  const x = TXT[lang] || TXT.en;
  return (
    <>
      {/* History of Muar (appears directly below the Hero Banner) */}
      <section className="section">
        <div className="section-head" style={{ textAlign: 'center' }}>
          <span className="eyebrow">{x.histEyebrow}</span>
          <h2 className="section-title">{x.histTitle}</h2>
          <p className="section-sub" style={{ margin: '0.5rem auto 0', maxWidth: '680px' }}>
            {x.histLead}
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem',
            marginTop: '1.5rem',
          }}
        >
          {x.histCards.map((item) => (
            <article key={item.year} className="event glass-panel">
              <span className="event-when">{item.year}</span>
              <h3 style={{ marginTop: '0.35rem' }}>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Explore Muar by Category */}
      <section className="section">
        <div className="section-head" style={{ textAlign: 'center' }}>
          <span className="eyebrow">{x.catEyebrow}</span>
          <h2 className="section-title">{x.catTitle}</h2>
          <p className="section-sub" style={{ margin: '0.5rem auto 0' }}>{x.catSub}</p>
        </div>
        <div className="cat-grid">
          {CAT_META.map((c) => {
            const n = allPlaces.filter((p) => p.category === c.key).length;
            return (
              <button key={c.key} className={`cat-tile ${c.tone}`} onClick={() => onPick(c.key)}>
                <span className="cat-icon">{c.icon}</span>
                <span className="cat-name">{x.catNames[c.key]}</span>
                <span className="cat-count">{n} {x.places}</span>
                <span className="cat-more">{x.viewMore} →</span>
              </button>
            );
          })}
        </div>
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <button className="btn btn-primary cta-big" onClick={onPlan}>{x.create} →</button>
        </div>
      </section>
    </>
  );
}

/* ---------- 1. Featured highlights ---------- */
export function Highlights({ onOpen, lang = 'en' }) {
  const x = TXT[lang] || TXT.en;
  // one place from each category, up to 3
  const picks = [];
  const seen = new Set();
  for (const p of allPlaces) {
    if (!seen.has(p.category)) { seen.add(p.category); picks.push(p); }
    if (picks.length === 3) break;
  }
  return (
    <section className="section">
      <div className="section-head" style={{ textAlign: 'center' }}>
        <h2 className="section-title">{x.hlTitle}</h2>
        <p className="section-sub" style={{ margin: '0.5rem auto 0' }}>{x.hlSub}</p>
      </div>
      <div className="highlight-grid">
        {picks.map((p) => (
          <article key={p.id} className="highlight glass-panel" onClick={() => onOpen(p)}>
            {p.image ? <img src={p.image} alt={p.name} loading="lazy" /> : <div className="image-placeholder" aria-hidden="true"><span>📍</span></div>}
            <div className="highlight-body">
              <h3>{p.name}</h3>
              <p>{p.note}</p>
              <span className="highlight-link">{x.hlBtn} →</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- 2. Events + Getting there ---------- */
const EVENTS = {
  en: [
    {
      icon: '🏮',
      name: 'Chinese New Year',
      when: 'Jan – Feb',
      desc: 'Lanterns, family reunion feasts and lion dances around the town.',
      images: ['/cny2.jpg', '/cny.jpg', '/cny3.jpg'],
    },
    {
      icon: '🌙',
      name: 'Hari Raya Aidilfitri',
      when: 'After Ramadan',
      desc: 'Ramadan bazaars and festive open houses with traditional Malay dishes.',
      images: ['/eid.jpg', '/eid2.jpg', '/eid3.jpg'],
    },
    {
      icon: '🪔',
      name: 'Deepavali',
      when: 'Oct – Nov',
      desc: 'Festival of lights, with decorated homes and temple celebrations.',
      images: ['/deep.jpg', '/deep2.jpg', '/deep3.jpg'],
    },
    {
      icon: '🎆',
      name: 'Merdeka & Local Events',
      when: 'Aug – Sep',
      desc: 'Parades and community events along the Muar river. Check local listings.',
      images: ['/merdeka.jpg', '/merdeka2.jpg', '/merdeka3.jpg'],
    },
  ],
  my: [
    {
      icon: '🏮',
      name: 'Tahun Baru Cina',
      when: 'Jan – Feb',
      desc: 'Tanglung, jamuan reunion keluarga dan tarian singa di sekitar bandar.',
      images: ['/cny1.jpg', '/cny2.jpg', '/cny3.jpg'],
    },
    {
      icon: '🌙',
      name: 'Hari Raya Aidilfitri',
      when: 'Selepas Ramadan',
      desc: 'Bazar Ramadan dan rumah terbuka dengan hidangan Melayu tradisional.',
      images: ['/eid1.jpg', '/eid2.jpg', '/eid3.jpg'],
    },
    {
      icon: '🪔',
      name: 'Deepavali',
      when: 'Okt – Nov',
      desc: 'Pesta cahaya dengan rumah berhias dan sambutan di kuil.',
      images: ['/deep1.jpg', '/deep2.jpg', '/deep3.jpg'],
    },
    {
      icon: '🎆',
      name: 'Merdeka & Acara Tempatan',
      when: 'Ogos – Sep',
      desc: 'Perarakan dan acara komuniti di tepi Sungai Muar. Semak senarai tempatan.',
      images: ['/merdeka1.jpg', '/merdeka2.jpg', '/merdeka3.jpg'],
    },
  ],
};
const ROUTES = [
  { from: 'Melaka', dist: '~50 km', time: '~45 min' },
  { from: 'Kuala Lumpur', dist: '~190 km', time: '~2 h 15 min' },
  { from: 'Johor Bahru', dist: '~170 km', time: '~2 h' },
  { from: 'Singapore', dist: '~200 km', time: '~2 h 30 min' },
];

export function EventsAndTravel({ lang = 'en' }) {
  const x = TXT[lang] || TXT.en;
  const ev = EVENTS[lang] || EVENTS.en;
  return (
    <>
      <section className="section">
        <div className="section-head" style={{ textAlign: 'center' }}>
          <h2 className="section-title">{x.evTitle}</h2>
          <p className="section-sub" style={{ margin: '0.5rem auto 0' }}>{x.evSub}</p>
        </div>
        <div className="event-grid">
          {ev.map((e) => (
            <div
              key={e.name}
              className="event glass-panel"
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
            >
              <div>
                <span className="event-icon">{e.icon}</span>
                <span className="event-when">{e.when}</span>
                <h3>{e.name}</h3>
                <p>{e.desc}</p>
              </div>

              {e.images && e.images.length > 0 && (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '0.45rem',
                    marginTop: '1rem',
                  }}
                >
                  {e.images.slice(0, 3).map((src, idx) => (
                    <div
                      key={idx}
                      style={{
                        aspectRatio: '1 / 1',
                        borderRadius: '8px',
                        overflow: 'hidden',
                        backgroundColor: 'rgba(11, 59, 36, 0.08)',
                      }}
                    >
                      <img
                        src={src}
                        alt={`${e.name} ${idx + 1}`}
                        loading="lazy"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          display: 'block',
                        }}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head" style={{ textAlign: 'center' }}>
          <span className="eyebrow">{x.journeyEyebrow}</span>
          <h2 className="section-title">{x.gtTitle}</h2>
          <p className="section-sub" style={{ margin: '0.5rem auto 0' }}>{x.gtSub}</p>
        </div>
        <div className="travel-wrap">
          <div className="glass-panel travel-table">
            <table>
              <thead><tr><th>{x.from}</th><th>{x.dist}</th><th>{x.time}</th><th></th></tr></thead>
              <tbody>
                {ROUTES.map((r) => (
                  <tr key={r.from}>
                    <td>{r.from}</td><td>{r.dist}</td><td>{r.time}</td>
                    <td>
                      <a className="route-link" target="_blank" rel="noopener noreferrer"
                         href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(r.from)}&destination=${encodeURIComponent('Muar, Johor')}`}>
                        {x.directions} ↗
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="travel-note">{x.note}</p>
          </div>
          <div className="glass-panel travel-weather">
            <span className="event-icon">🌤️</span>
            <h3>{x.best}</h3>
            <p>{x.bestDesc}</p>
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------- 3. FAQ + Gallery + Newsletter ---------- */
const FAQ = {
  en: [
    ['How many days do I need in Muar?', 'One full day covers the main food and heritage spots. Two to three days lets you explore at a relaxed pace. Use the Trip Planner to build your own plan.'],
    ['What is Muar famous for?', 'Muar is known for its food, including otak-otak and mee bandung, as well as heritage buildings, the riverfront and local culture.'],
    ['Is Muar halal-friendly?', 'Yes. Many eateries are halal, and you will also find Chinese and Indian food. Look for halal certification at each place.'],
    ['How do I get around?', 'A car or e-hailing is easiest. The town centre is also walkable for most of the heritage sites.'],
    ['What should I wear to temples and mosques?', 'Dress modestly with shoulders and knees covered, and remove your shoes before entering. See Local Customs in the Trip Planner.'],
  ],
  my: [
    ['Berapa hari yang diperlukan di Muar?', 'Satu hari penuh meliputi tempat makan dan warisan utama. Dua hingga tiga hari memberi masa untuk meneroka dengan santai. Gunakan Perancang Perjalanan untuk membina pelan anda.'],
    ['Muar terkenal dengan apa?', 'Muar terkenal dengan makanan seperti otak-otak dan mee bandung, serta bangunan warisan, tepi sungai dan budaya tempatan.'],
    ['Adakah Muar mesra halal?', 'Ya. Ramai kedai makan adalah halal, dan terdapat juga makanan Cina dan India. Semak pensijilan halal di setiap tempat.'],
    ['Bagaimana untuk bergerak di Muar?', 'Kereta atau e-hailing paling mudah. Pusat bandar juga boleh dilawati dengan berjalan kaki.'],
    ['Apa yang perlu dipakai ke kuil dan masjid?', 'Berpakaian sopan dengan bahu dan lutut tertutup, dan tanggalkan kasut sebelum masuk. Lihat Adat Tempatan dalam Perancang Perjalanan.'],
  ],
};

function normalizePlaceImage(image) {
  if (Array.isArray(image)) {
    return image.find((src) => typeof src === 'string' && src.trim()) || '';
  }
  return typeof image === 'string' && image.trim() ? image.trim() : '';
}

const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzb03TfVcOFvDozjI_PAD9ZAjffE_Ku20t98AZCwKJlNiaw7YNWqE6Sb67igFDFVj7X/exec';

export function FaqGalleryNewsletter({ onOpen, lang = 'en' }) {
  const x = TXT[lang] || TXT.en;
  const faq = FAQ[lang] || FAQ.en;
  const ev = EVENTS[lang] || EVENTS.en;
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const [activeFolder, setActiveFolder] = useState('all');
  const [previewPhoto, setPreviewPhoto] = useState(null);

  const folders = {
    accommodation: allPlaces
      .map((p) => ({
        id: `stay-${p.id}`,
        name: p.name,
        image: normalizePlaceImage(p.image),
        folder: 'accommodation',
        place: p,
      }))
      .filter((item) => item.place.category === 'accommodation' && item.image),
    food: allPlaces
      .map((p) => ({
        id: `food-${p.id}`,
        name: p.name,
        image: normalizePlaceImage(p.image),
        folder: 'food',
        place: p,
      }))
      .filter((item) => item.place.category === 'food' && item.image),
    heritage: allPlaces
      .map((p) => ({
        id: `heritage-${p.id}`,
        name: p.name,
        image: normalizePlaceImage(p.image),
        folder: 'heritage',
        place: p,
      }))
      .filter((item) => item.place.category === 'heritage' && item.image),
    festivals: ev.flatMap((festival, fIdx) =>
      (festival.images || [])
        .filter((src) => typeof src === 'string' && src.trim())
        .map((src, iIdx) => ({
          id: `fest-${fIdx}-${iIdx}`,
          name: `${festival.name} (${festival.when})`,
          image: src,
          folder: 'festivals',
          place: null,
        }))
    ),
  };

  const folderTabs = [
    { key: 'accommodation', icon: '🏨', label: x.folderStay, count: folders.accommodation.length },
    { key: 'food', icon: '🍜', label: x.folderFood, count: folders.food.length },
    { key: 'heritage', icon: '🏛️', label: x.folderHeritage, count: folders.heritage.length },
    { key: 'festivals', icon: '🎉', label: x.folderFestivals, count: folders.festivals.length },
  ];

  const visiblePhotos =
    activeFolder === 'all' ? Object.values(folders).flat() : folders[activeFolder] || [];

  const submit = async (e) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail) return;
    setStatus('sending');
    try {
      await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'subscribe',
          email: cleanEmail,
        }),
      });
      setStatus('done');
      setEmail('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <section className="section">
        <div className="section-head" style={{ textAlign: 'center' }}>
          <h2 className="section-title">{x.faqTitle}</h2>
        </div>
        <div className="faq-list">
          {faq.map(([q, a]) => (
            <details key={q} className="faq glass-panel">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head" style={{ textAlign: 'center' }}>
          <h2 className="section-title">{x.galTitle}</h2>
        </div>

        <div
          role="tablist"
          aria-label={x.galTitle}
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '0.6rem',
            flexWrap: 'wrap',
            marginBottom: '1.5rem',
          }}
        >
          {folderTabs.map((tab) => {
            const isSelected = activeFolder === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFolder(tab.key)}
                className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-outline'}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  borderRadius: '999px',
                  padding: '0.45rem 0.95rem',
                }}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
                <span style={{ opacity: 0.8, fontSize: '0.78rem' }}>({tab.count})</span>
              </button>
            );
          })}
        </div>

        {activeFolder === 'all' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {folderTabs
              .filter((tab) => tab.key !== 'all')
              .map((group) => {
                const items = folders[group.key] || [];
                return (
                  <div key={group.key} className="glass-panel" style={{ padding: '1.25rem' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '1rem',
                        paddingBottom: '0.5rem',
                        borderBottom: '1px solid rgba(11, 59, 36, 0.12)',
                      }}
                    >
                      <h3
                        style={{
                          margin: 0,
                          fontSize: '1.05rem',
                          color: 'var(--green-800)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                        }}
                      >
                        <span>{group.icon}</span>
                        <span>{group.label}</span>
                      </h3>
                      <span style={{ fontSize: '0.82rem', color: 'var(--ink-soft)' }}>
                        {items.length} {x.photosLabel}
                      </span>
                    </div>

                    <div className="gallery">
                      {items.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          className="gallery-item"
                          onClick={() => {
                            if (item.place && onOpen) {
                              onOpen(item.place);
                            } else {
                              setPreviewPhoto(item);
                            }
                          }}
                          aria-label={item.name}
                        >
                          <img src={item.image} alt={item.name} loading="lazy" />
                          <span>{item.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
          </div>
        ) : (
          <div className="gallery">
            {visiblePhotos.map((item) => (
              <button
                key={item.id}
                type="button"
                className="gallery-item"
                onClick={() => {
                  if (item.place && onOpen) {
                    onOpen(item.place);
                  } else {
                    setPreviewPhoto(item);
                  }
                }}
                aria-label={item.name}
              >
                <img src={item.image} alt={item.name} loading="lazy" />
                <span>{item.name}</span>
              </button>
            ))}
          </div>
        )}

        {previewPhoto && (
          <div
            onClick={() => setPreviewPhoto(null)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.72)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
              zIndex: 999,
            }}
          >
            <div
              className="glass-panel"
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: '520px',
                width: '100%',
                padding: '1rem',
                background: '#ffffff',
                borderRadius: '16px',
              }}
            >
              <img
                src={previewPhoto.image}
                alt={previewPhoto.name}
                style={{
                  width: '100%',
                  maxHeight: '360px',
                  objectFit: 'cover',
                  borderRadius: '12px',
                  display: 'block',
                }}
              />
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: '0.75rem',
                  gap: '0.75rem',
                }}
              >
                <strong style={{ color: 'var(--green-800)', fontSize: '0.95rem' }}>
                  {previewPhoto.name}
                </strong>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setPreviewPhoto(null)}
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="section">
        <form className="newsletter glass-panel" onSubmit={submit}>
          <h2 className="section-title">{x.nlTitle}</h2>
          <p className="section-sub" style={{ margin: '0.5rem auto 1.25rem' }}>{x.nlSub}</p>
          {status === 'done' ? (
            <p className="newsletter-done">✅ {x.nlThanks}</p>
          ) : (
            <>
              <div className="newsletter-row">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={status === 'sending'}
                  placeholder={x.nlPlace}
                />
                <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                  {status === 'sending' ? '…' : x.nlBtn}
                </button>
              </div>
              {status === 'error' && (
                <p style={{ color: '#c0392b', marginTop: '0.75rem', fontSize: '0.85rem' }}>
                  Something went wrong. Please try again.
                </p>
              )}
            </>
          )}
        </form>
      </section>
    </>
  );
}