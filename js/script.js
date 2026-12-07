
document.addEventListener("DOMContentLoaded", () => {
    const callButton = document.createElement("a");
    callButton.href = "tel:+919944392161";
    callButton.className = "float-call";
    callButton.textContent = "Call Now";
    callButton.setAttribute("aria-label", "Call Kumbakonam Packers and Movers");
    document.body.append(callButton);

    const pageTitles = document.querySelectorAll([
        ".hero-content h1",
        ".section > .container > h1",
        ".section > .container > h2",
        ".about-intro > h1",
        ".about-intro > h2",
        ".gallery-heading > h1",
        ".gallery-heading > h2",
        ".service-page > .container > h1",
        ".service-page > .container > h2",
        ".quote-heading > h2"
    ].join(", "));
    const revealImages = document.querySelectorAll([
        ".hero-media img",
        ".service-card-image",
        ".service-detail-image",
        ".gallery-grid img"
    ].join(", "));

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.18 });

        pageTitles.forEach((title) => {
            title.classList.add("title-float");
            revealObserver.observe(title);
        });

        revealImages.forEach((image) => {
            image.classList.add("image-reveal");
            revealObserver.observe(image);
        });
    }

    const trustMarquee = document.querySelector(".trust-marquee");

    if (trustMarquee) {
        const toggle = trustMarquee.querySelector(".trust-marquee__toggle");

        if (toggle) {
            toggle.addEventListener("click", () => {
                const isPaused = trustMarquee.classList.toggle("is-paused");
                toggle.setAttribute("aria-pressed", String(isPaused));
                toggle.setAttribute("aria-label", isPaused ? "Resume moving highlights" : "Pause moving highlights");
                toggle.textContent = isPaused ? "Resume" : "Pause";
            });
        }
    }

    const quoteForm = document.querySelector("#quoteForm");

    if (!quoteForm) return;

    quoteForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(quoteForm);
        const message = [
            "Hello, I would like to request a transport quote.",
            `Name: ${formData.get("name")}`,
            `Phone: ${formData.get("phone")}`,
            `Service: ${formData.get("service")}`,
            `From: ${formData.get("from")}`,
            `To: ${formData.get("to")}`,
            formData.get("message") ? `Details: ${formData.get("message")}` : ""
        ].filter(Boolean).join("\n");

        window.location.href = `https://wa.me/919944392161?text=${encodeURIComponent(message)}`;
    });
});
