import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Boot } from "./components/Boot";
import { Cursor } from "./components/Cursor";
import { Nav } from "./components/Nav";
import { SmoothScroll } from "./components/SmoothScroll";
import { Hero } from "./components/Hero";
import { Ticker } from "./components/Ticker";
import { Profile } from "./components/Profile";
import { Operations } from "./components/Operations";
import { ServiceLog } from "./components/ServiceLog";
import { Modules } from "./components/Modules";
import { Credentials } from "./components/Credentials";
import { Contact } from "./components/Contact";
import { ScrollTop } from "./components/ScrollTop";
import { Palette } from "./components/Palette";
import { Rails } from "./components/Rails";
import { MarkerStrip } from "./components/MarkerStrip";
import { SideNav } from "./components/SideNav";

export default function App() {
  const [booted, setBooted] = useState(false);

  return (
    <>
      <SmoothScroll />
      <Cursor />
      <AnimatePresence>
        {!booted && <Boot key="boot" onDone={() => setBooted(true)} />}
      </AnimatePresence>
      <Rails />
      <Nav />
      <MarkerStrip />
      <SideNav />
      <Palette />
      <main>
        <Hero started={booted} />
        <Ticker />
        <Profile />
        <Operations />
        <ServiceLog />
        <Modules />
        <Credentials />
        <Contact />
      </main>
      <ScrollTop />
    </>
  );
}
