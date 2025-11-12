
gsap.to("#nav",{
    backgroundColor: "#000",
    height: "110px",
    duration:0.5,
    scrollTrigger: {
        trigger: "#nav",
        scroller: "body",
        //markers: true,
        start: "top - 10%",
        end: "top - 11%",
        scrub:1
    }
})
gsap.to("#main",{
    backgroundColor: "#000",
    scrollTrigger:{
        trigger:"#main",
        scroller:"body",
        //markers:true,
        start:"top -70%",
        end: "top -80%",
        scrub:2
    }
})
gsap.from("#aboutus img, #aboutusin",{
    y: 70,
    opacity:0,
    duration: 0.1,
    stagger: 0.1,
    scrollTrigger:{
        trigger:"#aboutus",
        scroller:"body",
        //markers:true,
        start: "top 50%",
        end: "top 60%",
        scrub: 4
    }
})
gsap.from(".card",{
    scale: 0.8,
    opacity:0,
    duration: 0.5,
    scrollTrigger:{
        trigger:".card",
        scroller:"body",
        //markers:true,
        start: "top 55%",
        end: "top 70%",
        scrub: 4
    }}
)
gsap.from("#comma1",{
    y: -70,
    x: -70,
    scrollTrigger:{
        trigger:"#page3",
        scroller:"body",
        //markers:true,
        start:"top 55%",
        end:"top 45%",
        scrub:4
    }
})
gsap.from("#comma2",{
    y: 70,
    x: 70,
    scrollTrigger:{
        trigger:"#page3",
        scroller:"body",
        //markers:true,
        start:"top 55%",
        end:"top 45%",
        scrub:4
    }
})
gsap.from("#page4 h1",{
    y:50,
    scrollTrigger:{
        trigger:"#page4 h1",
        scroller:"body",
        //markers:true,
        start:"top 75%",
        end:"top 70%",
        scrub:3
    }
})

