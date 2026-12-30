const sections = [
    { slot: "header-slot", file: "sections/header.html" },
    { slot: "news-slot", file: "sections/news.html" },
    { slot: "education-slot", file: "sections/education.html" },
    { slot: "awards-slot", file: "sections/awards.html" },
    { slot: "publications-slot", file: "sections/publications.html" },
    { slot: "projects-slot", file: "sections/projects.html" }
];

Promise.all(
    sections.map(async ({ slot, file }) => {
        const response = await fetch(file);
        const container = document.getElementById(slot);
        if (response.ok && container) {
            container.innerHTML = await response.text();
        }
    })
).then(() => {
    if (window.location.hash) {
        const el = document.querySelector(window.location.hash);
        if (el) el.scrollIntoView();
    }
});
