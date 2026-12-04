const PROJECTS = [
    {
        id: 1,
        title: "Campus Task",
        category: "course",
        short: "软件工程实验课程项目",
        purpose: "一个校园跑腿任务清单工具.",
        tech: ["Python"],
        role: "独立完成后端开发",
        details: [
            "支持添加任务、查看任务列表、将任务标记为完成;数据持久化到 tasks.json.",
            "使用 Python 的 json 模块读写 JSON 文件,使用 datetime 模块处理日期.",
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
        short: "软件测试课程项目",
        purpose: "为软件测试课程搭建的小型电商网站,包含商品列表、购物车、结算支付、用户中心,并配套功能测试、UI 一致性测试、Selenium 自动化测试与安全测试报告.",
        tech: ["HTML5", "CSS3", "Python", "Selenium"],
        role: "我完成了全栈开发(前端 HTML/CSS、后端 Python),并撰写了测试报告.",
        details: [
            "商品:列表、关键词搜索、分类/价格筛选、排序、分页、详情页.",
            "购物车:添加/删除商品、修改数量、计算总价.",
            "结算:收货信息校验、订单确认、模拟支付(成功/失败/取消)、订单历史.",
            "用户:注册、登录、个人中心、资料编辑."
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
        short: "鼠标垫商店静态页面",
        purpose: "和朋友一起搭建的鼠标垫商店页面.",
        tech: ["HTML5"],
        role: "我完成了基础 UI 设计",
        details: [
            "支持图片切换动画,以及鼠标悬停放大镜效果.",
        ],
        featured: true,
        image: "assets/Mousepadshop.jpeg",
        alt: "项目三截图:Abyssgaming Mousepad Shop",
        caption: "Abyssgaming Mousepad Shop",
        link: "https://github.com/Luotianxi-520/abyssgaming"
    }

];

const SKILLS = [
    {
        category: "HTML / CSS",
        items: [
            {
                name: "语义化 HTML5",
                note: "课程练习 / 独立完成",
                evidence: "portfolio.html"
            },
            {
                name: "Flexbox 与 CSS Grid",
                note: "课程练习 / 独立完成",
                evidence: "portfolio.html"
            }
        ]
    },
    {
        category: "JavaScript",
        items: [
            {
                name: "DOM 查询与元素创建",
                note: "课程练习 / 独立完成",
                evidence: "portfolio.html"
            },
            {
                name: "Event Listening and Form Validation",
                note: "Course Exercise / Complete Independently",
                evidence: "contact.html"
            }
        ]
    },
   {
        category: "Java",
        items: [
            {
                name: "Java 基础语法与面向对象编程",
                note: "课程练习 / 独立完成",
                evidence: "portfolio.html"
            },
            {
                name: "Spring Boot Framework",
                note: "Course Exercise / Complete Independently",
                evidence: "contact.html"
            }
        ]
    }
];

const CATEGORY_LABELS = {
    course: "课程练习",
    personal: "个人项目"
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
        count.textContent = "共 " + PROJECTS.length + " 个项目";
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
                count.textContent = "共 " + visibleProjects.length + " 个项目";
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
    appendMetaRow(meta, "用途", project.purpose);

    const techRow = document.createElement("div");
    const techTerm = createElement("dt", "", "技术");
    const techDetail = document.createElement("dd");
    const tagList = createElement("ul", "tag-list");

    project.tech.forEach(function (tech) {
        tagList.appendChild(createElement("li", "", tech));
    });

    techDetail.appendChild(tagList);
    techRow.append(techTerm, techDetail);
    meta.appendChild(techRow);

    appendMetaRow(meta, "我的贡献", project.role);

    const actions = createElement("div", "work-actions");
    const toggle = createElement("button", "work-toggle", "查看详情");
    const detailsId = "project-" + project.id + "-details";

    toggle.type = "button";

    const details = createElement("div", "work-details");
    details.id = detailsId;
    details.hidden = true;
    details.appendChild(createElement("h4", "", "项目细节"));

    const detailList = createElement("ul", "detail-list");
    const detailItems = project.details || [];

    detailItems.forEach(function (item) {
        detailList.appendChild(createElement("li", "", item));
    });

    details.appendChild(detailList);

    toggle.addEventListener("click", function () {
        const nextExpanded = !toggle.classList.contains("is-open");

        toggle.classList.toggle("is-open", nextExpanded);
        toggle.textContent = nextExpanded ? "收起详情" : "查看详情";
        details.hidden = !nextExpanded;
    });

    actions.appendChild(toggle);
    body.append(heading, meta, actions, details);

    if (project.link) {
        const link = createElement("a", "work-link", "打开项目 →");
        link.href = project.link;
        body.appendChild(link);
    } else {
        body.appendChild(
            createElement("p", "work-note", "项目链接:")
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
                const evidence = createElement("a", "skill-evidence", "查看证据");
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
                return "请填写姓名.";
            }

            if (trimmed.length < 2) {
                return "姓名至少需要 2 个字符.";
            }

            return "";
        },
        email: function (value) {
            const trimmed = value.trim();

            if (trimmed === "") {
                return "请填写邮箱.";
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
                return "请输入有效的邮箱地址,例如 name@example.com.";
            }

            return "";
        },
        message: function (value) {
            const trimmed = value.trim();

            if (trimmed === "") {
                return "请填写留言.";
            }

            if (trimmed.length < 10) {
                return "留言至少需要 10 个字符.";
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
            status.textContent = "请先修正标红的字段再提交.";
            status.className = "form-status is-error";
            firstInvalid.focus();
            return;
        }

        status.textContent = "校验通过.这是演示表单,不会向任何服务器发送数据.";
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
