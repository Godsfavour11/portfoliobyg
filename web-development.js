/* =====================================================
   PREVIOUS / NEXT NAVIGATION
====================================================== */

const previousSection = document.getElementById("previousSection");
const nextSection = document.getElementById("nextSection");


if (previousSection) {
  previousSection.addEventListener("click", () => {
    window.location.href = "work.html";
  });
}


if (nextSection) {
  nextSection.addEventListener("click", () => {
    window.location.href = "cybersecurity.html";
  });
}



/* =====================================================
   SCROLL REVEAL
====================================================== */

const revealElements = document.querySelectorAll(
  "article, .alx-card"
);


if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );


  revealElements.forEach((element) => {

    element.classList.add("reveal");

    revealObserver.observe(element);

  });

}



/* =====================================================
   IMAGE FALLBACK
====================================================== */

