import "@/styles/globals.css";
import "@/styles/common.scss";
import Lenis from "@studio-freight/lenis";

import Layout from "@/components/Layout";
import { useEffect } from "react";
// https://api.vercel.com/v1/integrations/deploy/prj_AMvtut8nMRkLFfOnbbHy4pJoPExl/5Ae85Cr6nm

export default function App({ Component, pageProps, props }) {

  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.5, // Adjusting the duration to be slightly longer for smoother scrolling
      easing: (t) => 1 - Math.pow(1 - t, 4), // Smoother easing curve for a more natural feel
      smooth: true, // Enable smooth scroll
      smoothTouch: true, // Enable smooth scrolling on touch devices
    });

    // Animation frame loop
    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <Layout props={props}>
      <Component {...pageProps} />
    </Layout>
  );
}
