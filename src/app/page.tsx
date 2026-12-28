import {
  Loader,
  Navigation,
  Logo,
  MobileMenu,
  Hero,
  Introduction,
  SelectedWork,
  Services,
  Process,
  About,
  Resume,
  Questions,
  Closing,
  HomeFooter,
  Cursor,
} from "@/components/home/Sections";
import { HomeMotion } from "@/components/home/HomeMotion";
export const metadata = {
  title: "Ashish Tewari — Website and UI/UX designer",
  description:
    "Independent website and UI/UX designer. Selected projects, services, process and résumé.",
  icons: { icon: "/home/favicon.svg" },
};
export default function Home() {
  return (
    <>
      <HomeMotion />
      <Loader />
      <Navigation />
      <Logo />
      <MobileMenu />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Introduction />
        <SelectedWork />
        <Services />
        <Process />
        <About />
        <Resume />
        <Questions />
        <Closing />
      </main>
      <HomeFooter />
      <Cursor />
    </>
  );
}
