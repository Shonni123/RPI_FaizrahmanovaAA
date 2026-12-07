import { SECTION_CONTENT } from '../../constants/navigation.js';

export default function SectionStub({ sectionId, onBackHome }) {
  const content = SECTION_CONTENT[sectionId];

  if (!content) {
    return null;
  }

  return (
    <section className="section-stub" aria-labelledby="stub-title">
      <div className="stub-card">
        <p className="hero-eyebrow">{content.eyebrow}</p>
        <h1 id="stub-title" className="stub-title">
          {content.title}
        </h1>
        <p className="stub-description">{content.description}</p>
        <button type="button" className="btn btn-primary" onClick={onBackHome}>
          Вернуться на главную
        </button>
      </div>
    </section>
  );
}
