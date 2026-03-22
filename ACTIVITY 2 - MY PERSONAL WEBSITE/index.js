document.getElementById("home-btn").addEventListener("click", () => {
    window.location.href = "#home";
    document.documentElement.style.scrollBehavior = "smooth";
});

document.getElementById("skills-btn").addEventListener("click", () => {
    window.location.href = "#skills";
    document.documentElement.style.scrollBehavior = "smooth";
});

document.getElementById("projects-btn").addEventListener("click", () => {
    window.location.href = "#projects";
    document.documentElement.style.scrollBehavior = "smooth";
}); 

document.getElementById("contact-btn").addEventListener("click", () => {
    window.location.href = "#contact";
    document.documentElement.style.scrollBehavior = "smooth";
});

// CONTACTS

document.getElementById("github-btn").addEventListener("click" , () => {
    window.open("https://github.com/icerdayl", "_blank");
});

document.getElementById("fb-btn").addEventListener("click", () => {
    window.open("https://www.facebook.com/ahiezerdayl.dalangin", "_blank");
});

document.getElementById("linkedin-btn").addEventListener("click", () => {
    window.open("https://www.linkedin.com/in/ahiezer-dayl-p-dalangin-43817732a/", "_blank");
});

document.getElementById("instagram-btn").addEventListener("click", () => {
    window.open("https://www.instagram.com/ahiezerdayl", "_blank");
});

document.getElementById("discord-btn").addEventListener("click", () => {
    window.open("https://discord.com/users/721714233024446514", "_blank", "noopener,noreferrer");
});
