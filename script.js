gsap.registerPlugin(ScrollTrigger);

// Master timeline
const tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".pin-wrapper",
        start: "top top",
        end: "+=4000",
        scrub: 1,
        pin: true
    }
});

// --- Slide 1 ---
const slide1Text = document.querySelector('#slide-1 .mask-text');
const slide1Stroke = document.querySelector('#slide-1 .text-stroke');
const slide1Caption = document.querySelector('#slide-1 .caption');

tl.to([slide1Text, slide1Stroke], {
    scale: 30, // Scale up to reveal image
    transformOrigin: "50% 50%",
    ease: "power2.inOut",
    duration: 5
})
    .to(slide1Caption, {
        opacity: 1,
        y: 0,
        startAt: { y: 50 },
        duration: 2
    }, "-=2") // Reveal caption near end of scale
    .to('#slide-1', {
        opacity: 0,
        duration: 1
    }, "+=0.5"); // Wait a bit then fade out

// --- Slide 2 ---
const slide2Text = document.querySelector('#slide-2 .mask-text');
const slide2Stroke = document.querySelector('#slide-2 .text-stroke');
const slide2Caption = document.querySelector('#slide-2 .caption');

tl.to('#slide-2', {
    autoAlpha: 1,
    duration: 1
}, "-=0.5")
    .fromTo([slide2Text, slide2Stroke],
        { scale: 1, transformOrigin: "50% 50%" },
        {
            scale: 30,
            duration: 5,
            ease: "power2.inOut"
        }
    )
    .to(slide2Caption, {
        opacity: 1,
        y: 0,
        startAt: { y: 50 },
        duration: 2
    }, "-=2")
    .to('#slide-2', {
        opacity: 0,
        duration: 1
    }, "+=0.5");

// --- Slide 3 ---
const slide3Text = document.querySelector('#slide-3 .mask-text');
const slide3Stroke = document.querySelector('#slide-3 .text-stroke');
const slide3Caption = document.querySelector('#slide-3 .caption');

tl.to('#slide-3', {
    autoAlpha: 1,
    duration: 1
}, "-=0.5")
    .fromTo([slide3Text, slide3Stroke],
        { scale: 1, transformOrigin: "50% 50%" },
        {
            scale: 30,
            duration: 5,
            ease: "power2.inOut"
        }
    )
    .to(slide3Caption, {
        opacity: 1,
        y: 0,
        startAt: { y: 50 },
        duration: 2
    }, "-=2");
