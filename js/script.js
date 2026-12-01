const PROJECTS = [
    {
        id: 1,
        title: "Campus Task",
        category: "course",
        short: "Software Engineering Lab Project",
        purpose: "A campus errand task list tool.",
        tech: ["Python"],
        role: "Completed the backend development independently",
        details: [
            "Supports adding tasks, viewing the task list, and marking tasks as completed. Data is persisted to `tasks.json`.",
            "Uses Python's `json` module to read and write JSON files, and the `datetime` module to handle dates.",
        ],
        featured: true,
        image: "assets/campustask.jpeg",
        alt: "项目一截图:Campus Task",
        caption: "Campus Task",
        link: "https://github.com/Luotianxi-520/CampusTask"
    },
    {
        id: 2,
        title: "Shoplite",
        category: "course",
        short: "Software Testing Course Project",
        purpose: "A small e-commerce website for the software testing course, including product listings, shopping cart, checkout payment, user center, and accompanying functional testing, UI consistency testing, Selenium automation testing, and security testing reports.",
        tech: ["HTML5", "CSS3", "Python", "Selenium"],
        role: "I completed the full-stack development (frontend HTML/CSS, backend Python), as well as the writing of the test reports.",
        details: [
            "Products: List, keyword search, category/price filtering, sorting, pagination, detail page.",
            "Shopping Cart: Add/delete products, modify quantity, calculate total price.",
            "Checkout: Delivery information validation, order confirmation, simulated payment (success/failure/cancellation), order history.",
            "Users: Registration, login, personal center, profile editing."
        ],
        featured: true,
        image: "assets/shoplite.png",
        alt: "项目二截图:Shoplite",
        caption: "Shoplite",
        link: "https://github.com/Luotianxi-520/Shoplite"
    },
    {
        id: 3,
        title: "Abyssgaming Mousepad Shop",
        category: "personal",
        short: "A static page for a mousepad store",
        purpose: "A mousepad store page built with a friend",
        tech: ["HTML5"],
        role: "I completed the basic UI design",
        details: [
            "Supports animated image switching and hover effects to display a magnifier.",
        ],
        featured: true,
        image: "assets/Mousepadshop.jpeg",
        alt: "Project 3 Screenshot: Abyssgaming Mousepad Shop",
        caption: "Abyssgaming Mousepad Shop",
        link: "https://github.com/Luotianxi-520/abyssgaming"
    }

];

const SKILLS = [
    {
        category: "HTML / CSS",
        items: [
            {
                name: "Semantic HTML5",
                note: "Course Exercise / Complete Independently",
                evidence: "portfolio.html"
            },
            {
                name: "Flexbox And CSS Grid",
                note: "Course Exercise / Complete Independently",
                evidence: "portfolio.html"
            }
        ]
    },
    {
        category: "JavaScript",
        items: [
            {
                name: "DOM Query and Element Creation",
                note: "Course Exercise / Complete Independently",
                evidence: "portfolio.html"
            },
            {
                name: "Event Listening and Form Validation",
                note: "Course Exercise / Complete Independently",
                evidence: "portfolio.html"
            }
        ]
    },
   {
        category: "Java",
        items: [
            {
                name: "Basic Syntax and Object-Oriented Programming",
                note: "Course Exercise / Complete Independently",
                evidence: "portfolio.html"
            },
            {
                name: "Spring Boot Framework",
                note: "Course Exercise / Complete Independently",
                evidence: "portfolio.html"
            }
        ]
    }
];
const CATEGORY_LABELS = {
    course: "Course Exercise",
    personal: "Personal Project"
};


// 工具函数
function byId(id) {
    return document.getElementById(id);
}

function createElement(tagName, className, text) {
    const element = document.createElement(tagName);

    if (className) {
        element.className = className;
    }

    if (typeof text === "string") {
        element.textContent = text;
    }

    return element;
}
//首页小卡片
function buildProjectTile(project) {
    const link = createElement("a", "project-card");
    link.href = "portfolio.html#project-" + project.id;

    const icon = document.createElement("img");
    icon.className = "project-icon";
    icon.src = project.image;
    icon.alt = "";
    icon.width = 40;
    icon.height = 40;

    const name = createElement("span", "project-name", project.title);
    const desc = createElement("span", "project-desc", project.short);

    link.append(icon, name, desc);
    return link;
}

function renderProjectCards(container, projects, detailed) {
    if (!container) {
        return;
    }

    container.textContent = "";

    projects.forEach(function (project) {
        if (detailed) {
            container.appendChild(buildWorkCard(project));
        } else {
            container.appendChild(buildProjectTile(project));
        }
    });
}
//筛选
function initProjectFilter() {
    const buttons = document.querySelectorAll(".filter-button");
    const container = byId("project-list");
    const count = byId("result-count");

    if (!container || buttons.length === 0) {
        return;
    }

    if (count) {
        count.textContent = "Display " + PROJECTS.length + " projects";
    }

    buttons.forEach(function (button) {
        button.addEventListener("click", function () {
            const filter = button.dataset.filter;

            buttons.forEach(function (otherButton) {
                const isActive = otherButton === button;

                otherButton.classList.toggle("is-active", isActive);
            });

            const visibleProjects = filter === "all"
                ? PROJECTS
                : PROJECTS.filter(function (project) {
                    return project.category === filter;
                });

            renderProjectCards(container, visibleProjects, true);

            if (count) {
                count.textContent = "Display " + visibleProjects.length + " projects";
            }
        });
    });
}


//渲染作品卡
function appendMetaRow(list, label, value) {
    const row = document.createElement("div");
    const term = createElement("dt", "", label);
    const detail = createElement("dd", "", value);

    row.append(term, detail);
    list.appendChild(row);
}

function buildWorkCard(project) {
    const article = createElement("article", "work-card");
    article.id = "project-" + project.id;

    const figure = document.createElement("figure");
    figure.className = "work-figure";

    const image = document.createElement("img");
    image.src = project.image;
    image.alt = project.alt;
    image.width = 1200;
    image.height = 800;

    const caption = createElement("figcaption", "", project.caption);
    figure.append(image, caption);

    const body = createElement("div", "work-body");

    const heading = createElement("div", "work-heading");
    const title = createElement("h3", "", project.title);
    const badge = createElement(
        "span",
        "work-badge",
        CATEGORY_LABELS[project.category] || project.category
    );
    heading.append(title, badge);

    const meta = document.createElement("dl");
    meta.className = "work-meta";
    appendMetaRow(meta, "Purpose", project.purpose);

    const techRow = document.createElement("div");
    const techTerm = createElement("dt", "", "Skills");
    const techDetail = document.createElement("dd");
    const tagList = createElement("ul", "tag-list");

    project.tech.forEach(function (tech) {
        tagList.appendChild(createElement("li", "", tech));
    });

    techDetail.appendChild(tagList);
    techRow.append(techTerm, techDetail);
    meta.appendChild(techRow);

    appendMetaRow(meta, "Contribution", project.role);

    const actions = createElement("div", "work-actions");
    const toggle = createElement("button", "work-toggle", "View Details");
    const detailsId = "project-" + project.id + "-details";

    toggle.type = "button";

    const details = createElement("div", "work-details");
    details.id = detailsId;
    details.hidden = true;
    details.appendChild(createElement("h4", "", "Project Details"));

    const detailList = createElement("ul", "detail-list");
    const detailItems = project.details || [];

    detailItems.forEach(function (item) {
        detailList.appendChild(createElement("li", "", item));
    });

    details.appendChild(detailList);

    toggle.addEventListener("click", function () {
        const nextExpanded = !toggle.classList.contains("is-open");

        toggle.classList.toggle("is-open", nextExpanded);
        toggle.textContent = nextExpanded ? "Collapse Details" : "View Details";
        details.hidden = !nextExpanded;
    });

    actions.appendChild(toggle);
    body.append(heading, meta, actions, details);

    if (project.link) {
        const link = createElement("a", "work-link", "Open Project →");
        link.href = project.link;
        body.appendChild(link);
    } else {
        body.appendChild(
            createElement("p", "work-note", "Project Link:")
        );
    }

    article.append(figure, body);
    return article;
}

//渲染技能卡
function renderSkills() {
    const container = byId("skills-list");

    if (!container) {
        return;
    }

    container.textContent = "";

    SKILLS.forEach(function (group) {
        const section = createElement("section", "skill-group");
        section.appendChild(createElement("h3", "", group.category));

        const list = createElement("ul", "skill-items");

        group.items.forEach(function (item) {
            const listItem = createElement("li", "skill-item");
            const info = createElement("div", "skill-info");

            info.append(
                createElement("span", "skill-name", item.name),
                createElement("span", "skill-note", item.note)
            );
            listItem.appendChild(info);

            if (item.evidence) {
                const evidence = createElement("a", "skill-evidence", "View the evidence");
                evidence.href = item.evidence;
                listItem.appendChild(evidence);
            }

            list.appendChild(listItem);
        });

        section.appendChild(list);
        container.appendChild(section);
    });
}

function initFooterYear() {
    const year = byId("year");

    if (year) {
        year.textContent = String(new Date().getFullYear());
    }
}

// 启动:所有函数和数据都写好以后,在文件末尾按页面调用
initMobileMenu();
initFooterYear();

const page = document.body.dataset.page;

if (page === "home") {
    const featured = PROJECTS.filter(function (project) {
        return project.featured;
    }).slice(0, 6);

    renderProjectCards(byId("home-projects"), featured, false);
} else if (page === "skills") {
    renderSkills();
} else if (page === "portfolio") {
    renderProjectCards(byId("project-list"), PROJECTS, true);
    initProjectFilter();
} else if (page === "contact") {
    initContactForm();
}


function initContactForm() {
    const form = byId("contact-form");

    if (!form) {
        return;
    }

    const status = byId("form-status");
    const fields = {
        name: {
            input: byId("name"),
            error: byId("name-error")
        },
        email: {
            input: byId("email"),
            error: byId("email-error")
        },
        message: {
            input: byId("message"),
            error: byId("message-error")
        }
    };
//表单校验
    const validators = {
        name: function (value) {
            const trimmed = value.trim();

            if (trimmed === "") {
                return "Please fill in your name.";
            }

            if (trimmed.length < 2) {
                return "Name must be at least 2 characters long.";
            }

            return "";
        },
        email: function (value) {
            const trimmed = value.trim();

            if (trimmed === "") {
                return "Please fill in your email.";
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
                return "Please enter a valid email address, e.g., name@example.com.";
            }

            return "";
        },
        message: function (value) {
            const trimmed = value.trim();

            if (trimmed === "") {
                return "Please fill in your message.";
            }

            if (trimmed.length < 10) {
                return "Message must be at least 10 characters long.";
            }

            return "";
        }
    };

    function setError(field, message) {
        field.input.classList.toggle("is-invalid", Boolean(message));
        field.error.textContent = message;
    }

    function validateField(key) {
        const field = fields[key];
        const message = validators[key](field.input.value);

        setError(field, message);
        return message === "" ? null : field.input;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        let firstInvalid = null;

        Object.keys(fields).forEach(function (key) {
            const invalidInput = validateField(key);

            if (invalidInput && !firstInvalid) {
                firstInvalid = invalidInput;
            }
        });

        if (firstInvalid) {
            status.textContent = "Please correct the highlighted fields before submitting.";
            status.className = "form-status is-error";
            firstInvalid.focus();
            return;
        }

        status.textContent = "Validation passed. This is a demo form, no data will be sent to any server.";
        status.className = "form-status is-success";
    });

    Object.keys(fields).forEach(function (key) {
        const field = fields[key];

        field.input.addEventListener("blur", function () {
            validateField(key);
        });

        field.input.addEventListener("input", function () {
            if (field.input.classList.contains("is-invalid")) {
                validateField(key);
            }
        });
    });

    form.addEventListener("reset", function () {
        // reset 事件触发时控件尚未复原,延迟一帧再清空提示
        window.setTimeout(function () {
            Object.keys(fields).forEach(function (key) {
                setError(fields[key], "");
            });

            status.textContent = "";
            status.className = "form-status";
        }, 0);
    });
}

const fields = {
    name:    { input: byId("name"),    error: byId("name-error") },
    email:   { input: byId("email"),   error: byId("email-error") },
    message: { input: byId("message"), error: byId("message-error") }
};

const validators = {
    name: function (value) {
        // 具体规则见上面的完整代码
        return "";
    },
    email: function (value) {
        return "";
    },
    message: function (value) {
        return "";
    }
};

function setError(field, message) {
    field.input.classList.toggle("is-invalid", Boolean(message));
    field.error.textContent = message;
}

// 移动端菜单
function initMobileMenu() {
    const toggle = document.querySelector(".menu-toggle");
    const menu = byId("mobile-menu");

    if (!toggle || !menu) {
        return;
    }

    function setOpen(open) {
        menu.hidden = !open;
        toggle.classList.toggle("is-open", open);
        document.body.classList.toggle("menu-open", open);

        if (open) {
            const firstLink = menu.querySelector("a");

            if (firstLink) {
                firstLink.focus();
            }
        }
    }

    toggle.addEventListener("click", function () {
        setOpen(menu.hidden);
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !menu.hidden) {
            setOpen(false);
            toggle.focus();
        }
    });

    menu.addEventListener("click", function (event) {
        if (event.target.closest("a")) {
            setOpen(false);
        }
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 719 && !menu.hidden) {
            setOpen(false);
        }
    });
}
