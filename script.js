const faqs = document.querySelectorAll(".faq");

faqs.forEach(faq => {
    faq.querySelector(".faq-header").addEventListener("click", () => {
        faq.classList.toggle("active");
    });
});
