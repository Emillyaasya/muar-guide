import { useMemo } from 'react';
import { allPlaces } from '../data/muarData';

export default function Hero({ onPlanTrip, t }) {
  const { categoryCount, sourceDisplay } = useMemo(() => {
    const groups = new Set(
      allPlaces
        .map((p) => p.category)
        .filter(Boolean)
        .map((cat) =>
          cat === 'heritage' || cat === 'entertainment' ? 'thingsToDo' : cat
        )
    );

    const uniqueSources = new Set(
      allPlaces
        .map((p) => (typeof p.source === 'string' ? p.source.trim() : p.source?.url || p.source?.name))
        .filter(Boolean)
    );

    return {
      categoryCount: groups.size || 3,
      sourceDisplay:
        t.statsSourcesCount ??
        (uniqueSources.size > 0 ? String(uniqueSources.size) : '5+'),
    };
  }, [t.statsSourcesCount]);

  return (
    <section className="hero">
      <div className="hero-inner">
        <span className="hero-eyebrow">{t.heroEyebrow}</span>
        <h1 className="hero-title">
          {t.heroTitle1} <em>Muar</em>{t.heroTitle2}
        </h1>
        <p className="hero-sub">
          {t.heroSub}
        </p>
        <div className="hero-actions">
          <a href="#explore" className="btn btn-primary">{t.heroBtnExplore}</a>
          <button
            className="btn btn-ghost"
            onClick={onPlanTrip}
            style={{ cursor: 'pointer', border: '1.5px solid rgba(255,255,255,0.4)' }}
          >
            {t.heroBtnPlan}
          </button>
        </div>
        <div className="hero-stats">
          <div><strong>{categoryCount}</strong><span>{t.statsCat}</span></div>
          <div><strong>{allPlaces.length}</strong><span>{t.statsPlaces}</span></div>
          <div><strong>{sourceDisplay}</strong><span>{t.statsSources}</span></div>
        </div>
      </div>
    </section>
  );
}