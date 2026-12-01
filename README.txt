
Chinese name: Yao Jiayi
English name: Yekindar
Student number: 24046330

Project Concept:
Visually inspired by GitHub Dark theme: dark grey background (#0d1117), light grey cards (#161b22), and blue accent color (#096dd9). The site features a fixed frosted-glass navigation bar, full-width image showcase, card-based layout and a timeline with blue nodes. It is fully responsive for desktop, tablet and mobile devices; a hamburger menu is used for navigation on mobile.

How to Run:
This is a static website with no dependencies or build steps required.

To open:
Double-click index.html in File Explorer to launch it in your default browser. All internal links use relative file paths, so keep the entire project folder structure unchanged.

JavaScript Feature List:

# Feature	Description	Implementation

1	Data-driven rendering	Two datasets (PROJECTS, SKILLS) power the homepage, skills page and works page. Content can be updated by modifying these datasets.	Defined at the top of js/script.js
2	Dynamic skill list rendering	Skills are grouped into HTML/CSS, JavaScript and Java, with "View the evidence" links for each entry.	renderSkills()
3	Expand / collapse work details	Click "View Details" to toggle the detail panel; the button text switches between "View Details" and "Collapse Details".	Click event inside buildWorkCard()

Notes:
All dynamic content is built with native DOM APIs (querySelector, createElement, textContent, etc.) and text is inserted via textContent only.
"Back to Top" and smooth anchor scrolling are implemented with HTML anchors and CSS scroll-behavior: smooth, and are not JavaScript features.
No carousel, typewriter, theme switcher or language switcher effects are included.

Test Log:
1	Page loading	Passed
2	Navigation between pages	Passed
3	Skill list rendering	Passed
4	Work list rendering	Passed
5	Category filtering	Passed

I developed the HTML, CSS and JavaScript for this individual project myself. I did not use generative AI, frameworks, third‑party code, or another person's solution.