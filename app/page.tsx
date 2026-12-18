// トップページ。誌面の部品を上から順に並べているだけ
import { Nav } from '@/components/Nav';
import { OrnamentDefs } from '@/components/Ornaments';
import { Cover, EditorsNote, Contents, Feature, Numbers, Works, Profile, Contact, Footer, Overlays } from '@/components/Magazine';
import { Effects } from '@/components/Effects';

export default function Home() {
  return (
    <>
      <OrnamentDefs />
      <Overlays />
      <Nav onHero />
      <main id="top">
        <Cover />
        <EditorsNote />
        <Contents />
        <Feature />
        <Numbers />
        <Works />
        <Profile />
        <Contact />
      </main>
      <Footer />
      <Effects />
    </>
  );
}
