export default function SelectionModal({ selectedStep, onClose }) {
  if (!selectedStep) return null;

  return (
    <div
      className="modal-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="process-modal-title"
      >
        <button type="button" className="modal-close" aria-label="Закрыть окно" onClick={onClose}>
          ×
        </button>
        <p className="modal-eyebrow">ЭТАП {selectedStep.number}</p>
        <h2 id="process-modal-title" className="modal-title">
          {selectedStep.title}
        </h2>
        <p className="modal-lead">{selectedStep.summary}</p>
        <p className="modal-text">{selectedStep.details}</p>
        <div className="modal-actions">
          <button type="button" className="btn-primary modal-action-btn" onClick={onClose}>
            Понятно
          </button>
        </div>
      </div>
    </div>
  );
}
