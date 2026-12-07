import { useEffect, useState } from 'react';
import { PROCESS_STEPS } from '../../constants/navigation.js';
import SelectionModal from '../Modal/SelectionModal.jsx';

export default function ProcessCards() {
  const [selectedStep, setSelectedStep] = useState(null);

  useEffect(() => {
    if (!selectedStep) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedStep(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedStep]);

  return (
    <section className="bottom-section" aria-label="Этапы работы">
      <div className="process-grid">
        {PROCESS_STEPS.map((step) => (
          <button
            key={step.id}
            type="button"
            className={`process-card${selectedStep?.id === step.id ? ' active' : ''}`}
            onClick={() => setSelectedStep(step)}
          >
            <span className="process-number">{step.number}</span>
            <span className="process-title">{step.title}</span>
          </button>
        ))}
      </div>

      <p className="variant-label">ВАРИАНТ 16 / 30</p>

      <SelectionModal selectedStep={selectedStep} onClose={() => setSelectedStep(null)} />
    </section>
  );
}
