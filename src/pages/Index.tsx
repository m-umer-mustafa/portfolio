import SiteHeader from '@/components/SiteHeader';
import HeroMap from '@/components/HeroMap';
import LineSection from '@/components/LineSection';
import { Route, Toolkit } from '@/components/RouteAndToolkit';
import SiteFooter from '@/components/SiteFooter';

const Index = () => (
  <>
    <a href="#main" className="skip-link">
      Skip to the work
    </a>
    <SiteHeader />
    <main id="main">
      <HeroMap />
      <LineSection line="models" />
      <LineSection line="web" />
      <Route />
      <Toolkit />
    </main>
    <SiteFooter />
  </>
);

export default Index;
