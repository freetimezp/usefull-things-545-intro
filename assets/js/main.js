const title = new SplitText(".title", {
    type: "chars",
    mask: "chars",
});
const heading = new SplitText(".heading", {
    type: "chars",
    mask: "chars",
});
const counter = document.querySelector(".count p");

gsap.set(".card", {
    xPercent: -50,
    yPercent: -50,
    scale: 0,
    rotate: (i) => [8, -3, -10, 10, -7, 5][i],
});

gsap.set([title.chars, heading.chars], {
    yPercent: 100,
    rotation: 10,
    transformOrigin: "0% 100%",
});

gsap.set(".count p", { yPercent: 100 });

const tl = gsap.timeline({ delay: 0.5 });

tl.to(".card", {
    scale: 1,
    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    duration: 1,
    ease: "power3.inOut",
    stagger: 0.2,
});

tl.set(".brand", { visibility: "visible" }, 0.35);

tl.to(
    title.chars,
    {
        yPercent: 0,
        rotation: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.04,
    },
    0.35,
);

tl.to(".count p", { yPercent: 0, duration: 1, ease: "power3.out" }, "<");

tl.to(
    { value: 0 },
    {
        value: 100,
        duration: 2,
        ease: "power2.inOut",
        onUpdate() {
            counter.textContent = String(
                Math.round(this.targets()[0].value),
            ).padStart(3, "0");
        },
    },
    "<0.5",
);

tl.to(
    title.chars,
    {
        yPercent: -100,
        rotation: -10,
        duration: 0.75,
        ease: "power3.in",
        stagger: 0.04,
    },
    3.25,
);

tl.to(".count p", { yPercent: -100, duration: 0.75, ease: "power3.in" }, 3.25);

tl.to(
    ".card",
    {
        scale: 0,
        clipPath: "polygon(20% 20%, 80% 20%, 80% 80%, 20% 80%)",
        duration: 1,
        ease: "power3.inOut",
        stagger: -0.075,
    },
    3.5,
);

tl.to(
    ".loader",
    {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
        duration: 1,
        ease: "power3.inOut",
    },
    4.35,
);

tl.set(".heading", { visibility: "visible" }, 4.65);

tl.to(
    heading.chars,
    {
        yPercent: 0,
        rotation: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.04,
    },
    4.65,
);
