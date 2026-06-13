"use client";

import { useEffect } from "react";

export default function ScrollRevealManager() {
  useEffect(() => {
    // Scroll Reveal Animations
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    // Initial observation
    document
      .querySelectorAll(".scroll-reveal")
      .forEach((el) => revealObserver.observe(el));
      
    // Set up a mutation observer to handle dynamically added elements
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'childList') {
          mutation.addedNodes.forEach((node) => {
            if (node instanceof Element) {
              if (node.classList.contains('scroll-reveal')) {
                revealObserver.observe(node);
              }
              node.querySelectorAll('.scroll-reveal').forEach((el) => {
                revealObserver.observe(el);
              });
            }
          });
        }
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      revealObserver.disconnect();
      observer.disconnect();
    };
  }, []);

  return null;
}
