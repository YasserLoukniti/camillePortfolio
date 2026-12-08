import { About } from '../components/home/About';
import { Hero } from '../components/home/Hero';
import { VisualStrip } from '../components/home/VisualStrip';
import { WorkGrid } from '../components/home/WorkGrid';

export default function Home() {
  return (
    <main>
      <Hero />
      <VisualStrip />
      <WorkGrid />
      <About />
    </main>
  );
}
