document.querySelector('.year').innerHTML = new Date().getFullYear()
const header = document.querySelector('.header')
const navbtn = document.querySelector('.btn-mobile-nav')
navbtn.addEventListener("click", () => header.classList.toggle('nav-open'))

const allLinks = document.querySelectorAll("a:link");

allLinks.forEach(function (link) {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const href = link.getAttribute("href");

    // Scroll back to top
    if (href === "#")
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

    // Scroll to other links
    if (href !== "#" && href.startsWith("#")) {
      const sectionEl = document.querySelector(href);
      sectionEl.scrollIntoView({ behavior: "smooth" });
      header.classList.toggle("nav-open");
    }

  });
});

const hero = document.querySelector('.section-hero')
const obs = new IntersectionObserver(function (entries) {
  const ent = entries[0]
  if (ent.isIntersecting === false) {
    document.body.classList.add('sticky')
  } else {
    document.body.classList.remove('sticky')
  }
}, {
  root: null,
  threshold: 0,
  rootMargin: '-80px',
})
obs.observe(hero)