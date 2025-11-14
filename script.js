const innovation = {
  Element: document.querySelector(".innovation"),
  bgMedia: document.querySelectorAll(".innovation_bg_media"),
};

const card = {
  thumbnail: document.querySelectorAll(".innovation_card_thumbnail > img"),
};

function init() {
  Splitting({
    target: innovation.bgMedia,
    by: "cells",
    rows: 24,
    image: true,
  });

  innovation.bgMedia.forEach((media) => {
    const flashLine = document.createElement("div");
    flashLine.classList.add("split-flash-line");
    media.appendChild(flashLine);
  });
}

function bichWalaAnimation() {
  const total = innovation.bgMedia.length;
  const t1 = gsap.timeline({
    scrollTrigger: {
      trigger: innovation.Element,
      start: "top top",
      end: `+=${total * 1000}`,
      scrub: true,
      pin: true,
    },
  });

  innovation.bgMedia.forEach((item, i) => {
    const itemcells = item.querySelectorAll(".cell");
    const thumb = card.thumbnail[i];
    const flashLine = item.querySelector(".split-flash-line");

    gsap.set(item, { zIndex: total - i });
    gsap.set(thumb, {
      clipPath: `inset(0% 0% 0% 0%)`,
      zIndex: total - i,
    });
    gsap.set(flashLine, {
      scaleX: 0,
      opacity: 0.8,
      transformOrigin: "center center",
    });

    if (i < total - 1) {
      const section = t1.duration() + 1;
      t1.addLabel(`scene${i}`, section);

      t1.to(
        itemcells,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          stagger: {
            each: 0.2, // speed of each stripe
            amount: 1.5,
            from: "end",
          },
          duration: 1.4,
          ease: "power2.inOut",
        },
        `scene${i}`
      );

      // Flash effect
      t1.to(
        flashLine,
        {
          scaleX: 1.5,
          opacity: 1,
          duration: 0.35,
          ease: "power2.inOut",
        },
        `scene${i}+=0.2`
      );

      t1.to(
        flashLine,
        {
          scaleX: 0,
          opacity: 0,
          duration: 0.4,
          ease: "power2.out",
        },
        `scene${i}+=0.45`
      );

      // Foreground thumbnail (synced perfectly)
      t1.to(
        thumb,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 2.5,
          ease: "power2.inOut",
        },
        `scene${i}`
      );
    }
  });
}

function lenis() {
  const lenis = new Lenis();
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

lenis();
init();
bichWalaAnimation();
