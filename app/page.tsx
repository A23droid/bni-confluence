import Header from "@/components/header"
import Hero from "@/components/hero"
import Highlights from "@/components/highlights"
import WhyAttend from "@/components/why-attend"
import Agenda from "@/components/agenda"
import Speakers from "@/components/speakers"
import Venue from "@/components/venue"
import Opportunities from "@/components/opportunities"
import ChapterPerformances from "@/components/chapter-performances"
import Footer from "@/components/footer"

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <Hero />
      <Highlights />
      <WhyAttend />
      <Agenda />
      <Speakers />
      <Venue />
      <Opportunities />
      <ChapterPerformances />
      <Footer />
    </div>
  )
}
