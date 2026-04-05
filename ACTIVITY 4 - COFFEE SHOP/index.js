document.addEventListener("DOMContentLoaded", function () {
	var sections = document.querySelectorAll("#content .section");
	var navLinks = document.querySelectorAll("#nav a[href^='#']");

	function showSection(sectionId) {
		sections.forEach(function (section) {
			section.classList.remove("active");
		});

		var targetSection = document.querySelector(sectionId);
		if (targetSection) {
			targetSection.classList.add("active");
		}
	}

	navLinks.forEach(function (link) {
		link.addEventListener("click", function (event) {
			var targetId = link.getAttribute("href");
			if (!targetId || targetId === "#") {
				return;
			}

			event.preventDefault();
			showSection(targetId);
		});
	});

	if (window.location.hash) {
		showSection(window.location.hash);
	}
});
