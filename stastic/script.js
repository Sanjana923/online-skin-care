// Wait for page to load
document.addEventListener("DOMContentLoaded", () => {
    // Animate hero section text
    const heroText = document.querySelector(".hero h2");
    heroText.style.opacity = 0;
    heroText.style.transform = "translateY(-20px)";
    setTimeout(() => {
        heroText.style.transition = "all 0.8s ease";
        heroText.style.opacity = 1;
        heroText.style.transform = "translateY(0)";
    }, 200);

    // Add Buy Now button action
    const buttons = document.querySelectorAll(".buy-btn");
    buttons.forEach(button => {
        button.addEventListener("click", () => {
            alert(`Thank you for your interest in ${button.dataset.product}! We'll contact you soon.`);
        });
    });

    // Scroll to top button
    const scrollBtn = document.getElementById("scrollTopBtn");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 200) {
            scrollBtn.style.display = "block";
        } else {
            scrollBtn.style.display = "none";
        }
    });

    // ✅ Moved this inside DOMContentLoaded
    scrollBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});
