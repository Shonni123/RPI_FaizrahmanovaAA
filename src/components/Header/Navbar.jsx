import { NAV_ITEMS } from '../../constants/navigation.js';

export default function Header({ activeSection, onSelectSection, onOpenContact }) {
  return (
    <header className="header">
      <button
        type="button"
        className="header-logo"
        onClick={() => onSelectSection('about')}
      >
        COMMON
      </button>

      <nav className="header-nav" aria-label="Основная навигация">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`header-nav-link${isActive ? ' active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onSelectSection(item.id)}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      <button
        type="button"
        className="btn-primary header-cta"
        onClick={onOpenContact}
      >
        Связаться
      </button>
    </header>
  );
}
