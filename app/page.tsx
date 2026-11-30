import CardGrid from "@/components/CardGrid";
import ContactForm from "@/components/ContactForm";
import LiveStream from "@/components/LiveStream";
import Roots from "@/components/Roots";
import VideoBand from "@/components/VideoBand";
import VirtualTour from "@/components/VirtualTour";
import Welcome from "@/components/Welcome";
import { site } from "@/content/site";

// Re-render each hour so nothing time-sensitive goes stale.
export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      {/* Fills the screen with the header; scrolling reveals the rest. */}
      <VideoBand />

      <Welcome />

      <CardGrid
        id="five-ks"
        heading={site.fiveKs.heading}
        intro={site.fiveKs.intro}
        items={site.fiveKs.items}
        note={site.fiveKs.note}
        columns={3}
        subtle
      />

      <Roots />

      <VirtualTour />

      <CardGrid
        id="before-you-come"
        heading={site.beforeYouCome.heading}
        intro={site.beforeYouCome.intro}
        items={site.beforeYouCome.items}
        note={site.beforeYouCome.note}
        variant="filled"
        columns={4}
      />

      <LiveStream />

      <ContactForm />
    </>
  );
}
