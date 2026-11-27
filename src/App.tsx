import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Intro } from "./components/Intro";
import { Cursor } from "./components/Cursor";
import { Nav } from "./components/Nav";
import { Rails } from "./components/Rails";
import { SideNav } from "./components/SideNav";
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

export default function App() {
  const [ready, setReady] = useState(false);

  return (
    <>
      <AnimatePresence>
        {!ready && <Intro key="intro" onDone={() => setReady(true)} />}
      </AnimatePresence>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Cursor />
      <Nav />
      <Rails />
      <SideNav />
      <Palette />
      <main id="main">
        <Hero ready={ready} />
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
