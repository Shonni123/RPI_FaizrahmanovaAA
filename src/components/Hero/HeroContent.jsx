export default function HeroContent({ onExplore }) {
  return (
    <div className="hero-content" aria-labelledby="hero-title">
      <p className="hero-eyebrow">ЦИФРОВАЯ СРЕДА</p>
      <h1 id="hero-title" className="hero-title">
        Откройте свой
        <br />
        следующий маршрут
      </h1>
      <p className="hero-subtitle">
        Откройте новые направления и познакомьтесь с тем, что мы подготовили для вас.
      </p>
      <button type="button" className="btn-primary hero-cta" onClick={onExplore}>
        Изучить
      </button>
    </div>
  );
}
