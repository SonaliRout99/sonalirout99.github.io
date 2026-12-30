const modules = [
    { slot: "header-slot", file: "sections/header.html" },
    { slot: "activities-slot", file: "sections/activities.html" },
    { slot: "projects-slot", file: "sections/projects.html" },
    { slot: "publications-slot", file: "sections/publications.html" },
    { slot: "education-slot", file: "sections/education.html" },
    { slot: "awards-slot", file: "sections/awards.html" },
    { slot: "skills-slot", file: "sections/skills.html" }
];

Promise.all(
    modules.map(async ({ slot, file }) => {
        const res = await fetch(file);
        if (res.ok) {
            document.getElementById(slot).innerHTML = await res.text();
        }
    })
).then(() => {
    // Scroll to section anchor if URL contains a hash (e.g., #publications)
    if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) target.scrollIntoView();
    }
});
