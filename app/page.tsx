import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ReadingRibbon from "@/components/ReadingRibbon";
import TelegramPage from "@/components/TelegramPage";

export default function Home() {
  return (
    <TelegramPage>
      <Navbar />
      <main>
        <Hero />
      </main>
    </TelegramPage>
  );
}
