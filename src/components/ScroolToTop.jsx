import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    // If you scroll inside a container (UserLayout), scroll it
    const container = document.getElementById("app-scroll");

    const scrollToTop = () => {
      if (container) container.scrollTo({ top: 0, left: 0, behavior: "auto" });
      else window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    };

    // Run twice to defeat late focus/auto-scroll from components
    scrollToTop();
    requestAnimationFrame(scrollToTop);
  }, [pathname]);

  return null;
}