import { motion } from "framer-motion";
import { Cursor } from "./components/Cursor";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Profile } from "./components/Profile";
import { Operations } from "./components/Operations";
import { ServiceLog } from "./components/ServiceLog";
import { Modules } from "./components/Modules";
import { Credentials } from "./components/Credentials";
import { Contact } from "./components/Contact";
import { ScrollTop } from "./components/ScrollTop";
import { Palette } from "./components/Palette";

export default function App() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <Cursor />
      <Nav />
      <Palette />
      <main>
        <Hero />
        <Profile />
        <Operations />
        <ServiceLog />
        <Modules />
        <Credentials />
        <Contact />
      </main>
      <ScrollTop />
    </motion.div>
  );
}
