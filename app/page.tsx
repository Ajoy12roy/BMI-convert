import BMICalculator from './components/BMICalculator';
import UnitConverter from './components/UnitConverter';
import Title from './components/Title';
import MusicPlayer from './components/MusicPlayer';

export default function Home() {
  return (
    <main className="main">
      <div className="pageInner">
        <Title />
        <div className="cardsWrap">
          <UnitConverter />
          <BMICalculator />
        </div>
      </div>
      <MusicPlayer />
    </main>
  );
}
