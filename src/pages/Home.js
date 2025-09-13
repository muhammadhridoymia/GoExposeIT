import { useEffect } from "react";
import Hero from "../component/Hero";
import Navbar from "../component/Navbar";
import Services from "../component/Services";
import Processes from "../component/Processes";
import Footer from "../component/Footer";
import Details from "../component/Details";
import ChatButton from "../component/Chatbutton";
import VideoBackground from "../component/video";


export default function Home() {
  const message = "message for wake up.";
  const url = process.env.REACT_APP_API_URL;

useEffect(() => {
  const WakeUp = async () => {
    try {
      console.log("Calling WakeUp API:", `${url}/api/wake/up/${message}`);

      const res = await fetch(`${url}/api/wake/up/${message}`);
      if (!res.ok) {
        console.warn("Wake API responded with status", res.status);
        return;
      }

      const data = await res.json();
      console.log("Wake response:", data?.message ?? data);

    } catch (error) {
      console.error("WakeUp error:", error);
    }
  };

  setTimeout(WakeUp,3000)
}, []);


  return (
    <div>
      <Navbar />
      <Hero />
      <Details />
      <Services />
      <Processes />
      <VideoBackground/>
      <Footer />
      <ChatButton />
    </div>
  );
}
