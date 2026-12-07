import { useEffect, useState } from 'react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactModal({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleResetAndClose = () => {
    setName('');
    setEmail('');
    setErrors({});
    setIsSubmitted(false);
    onClose();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Введите ваше имя';
    }
    if (!email.trim()) {
      nextErrors.email = 'Введите email';
    } else if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Введите корректный email';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitted(true);
  };

  return (
    <div
      className="modal-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleResetAndClose();
        }
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
      >
        <button
          type="button"
          className="modal-close"
          aria-label="Закрыть окно"
          onClick={handleResetAndClose}
        >
          ×
        </button>

        {isSubmitted ? (
          <div className="modal-success">
            <p className="modal-eyebrow">ГОТОВО</p>
            <h2 id="contact-modal-title" className="modal-title">
              Заявка отправлена
            </h2>
            <p className="modal-text">
              Спасибо, {name.trim()}! Мы получили ваше обращение и свяжемся с вами по адресу{' '}
              <strong>{email.trim()}</strong>.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleResetAndClose}
              >
                Закрыть
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="modal-eyebrow">ОБРАТНАЯ СВЯЗЬ</p>
            <h2 id="contact-modal-title" className="modal-title">
              Связаться с COMMON
            </h2>
            <p className="modal-text">
              Оставьте контакты, и мы подскажем оптимальный маршрут для вашего проекта.
            </p>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="contact-name" className="form-label">
                  Имя
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className={`form-input${errors.name ? ' is-invalid' : ''}`}
                  placeholder="Например, Анна"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    if (errors.name) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-label">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className={`form-input${errors.email ? ' is-invalid' : ''}`}
                  placeholder="name@example.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="modal-actions">
                <button type="submit" className="btn btn-primary form-submit">
                  Отправить
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
