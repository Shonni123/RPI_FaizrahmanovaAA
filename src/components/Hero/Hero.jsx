import HeroContent from './HeroContent.jsx';
import HeroCard from './HeroCard.jsx';

export default function Hero({ onExplore }) {
  return (
    <div className="hero">
      <HeroContent onExplore={onExplore} />
      <HeroCard />
    </div>
  );
}
