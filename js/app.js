const currentPage = document.body.dataset.page;
const rootPath = currentPage === "home" ? "" : "../";
const toast = document.querySelector("#toast");

function readData(key, fallback) {
    try {
        const savedData = localStorage.getItem(key);

        if (savedData) {
            return JSON.parse(savedData);
        }
    } catch (error) {
        return fallback;
    }

    return fallback;
}

function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function showToast(message) {
    if (!toast) {
        return;
    }

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(window.worknestToastTimer);

    window.worknestToastTimer = setTimeout(function () {
        toast.classList.remove("show");
    }, 2600);
}

function getAllJobs() {
    const extraJobs = readData("worknest_extra_jobs", []);
    return worknestJobs.concat(extraJobs);
}

function getSavedJobs() {
    return readData("worknest_saved_jobs", []);
}

function getApplications() {
    return readData("worknest_applications", []);
}

function getCompany(companyId) {
    return worknestCompanies.find(function (company) {
        return company.id === companyId;
    });
}

function getJob(jobId) {
    return getAllJobs().find(function (job) {
        return job.id === jobId;
    });
}

function getRootLink(page) {
    return rootPath + page;
}

function renderHeader() {
    const header = document.querySelector("#site-header");

    if (!header) {
        return;
    }

    const navItems = [
        { label: "Trang chủ", link: "index.html", page: "home" },
        { label: "Tìm việc", link: "pages/jobs.html", page: "jobs" },
        { label: "Ngành nghề", link: "pages/categories.html", page: "categories" },
        { label: "Doanh nghiệp", link: "pages/companies.html", page: "companies" },
        { label: "Góc ghi chú", link: "pages/career-advice.html", page: "career-advice" },
        { label: "Về Worknest", link: "pages/about.html", page: "about" },
        { label: "Đăng nhập", link: "pages/login.html", page: "login", mobileOnly: true },
        { label: "Tạo tài khoản", link: "pages/register.html", page: "register", mobileOnly: true }
    ];

    let navHTML = "";

    navItems.forEach(function (item) {
        const activeClass = currentPage === item.page ? "active" : "";

        navHTML += `
            <a class="nav-link ${activeClass} ${item.mobileOnly ? "nav-auth-link" : ""}" href="${getRootLink(item.link)}" ${activeClass ? 'aria-current="page"' : ""}>
                ${item.label}
            </a>
        `;
    });

    header.innerHTML = `
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="${getRootLink("index.html")}" aria-label="Worknest trang chủ">
                    <span class="brand-mark">w</span>
                    <span class="brand-name">worknest<span>.</span></span>
                </a>

                <button class="menu-button" id="menu-button" type="button" aria-label="Mở menu" aria-expanded="false">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <nav class="main-nav" id="main-nav" aria-label="Điều hướng chính">
                    ${navHTML}
                </nav>

                <div class="header-actions">
                    <a class="header-pill" href="${getRootLink("pages/saved.html")}">
                        Đã lưu <span class="saved-count" id="saved-count">0</span>
                    </a>
                    <a class="header-text-link" href="${getRootLink("pages/login.html")}">Đăng nhập</a>
                    <a class="header-text-link header-register" href="${getRootLink("pages/register.html")}">Tạo tài khoản</a>
                    <a class="header-pill primary" href="${getRootLink("pages/post-job.html")}">Đăng tin ↗</a>
                </div>
            </div>
        </header>
    `;

    updateSavedCount();

    const menuButton = document.querySelector("#menu-button");
    const mainNav = document.querySelector("#main-nav");

    menuButton.addEventListener("click", function () {
        const isOpen = mainNav.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Đóng menu" : "Mở menu");
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            mainNav.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Mở menu");
        });
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && mainNav.classList.contains("open")) {
            mainNav.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Mở menu");
            menuButton.focus();
        }
    });

    const siteHeader = header.querySelector(".site-header");

    function updateHeaderScrollState() {
        siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
    }

    updateHeaderScrollState();
    window.addEventListener("scroll", updateHeaderScrollState, { passive: true });
}

function renderFooter() {
    const footer = document.querySelector("#site-footer");

    if (!footer) {
        return;
    }

    footer.innerHTML = `
        <footer class="site-footer">
            <div class="page-width">
                <div class="footer-grid">
                    <div class="footer-brand">
                        <a class="brand" href="${getRootLink("index.html")}">
                            <span class="brand-mark">w</span>
                            <span class="brand-name">worknest<span>.</span></span>
                        </a>
                        <p>Một góc nhỏ để những cơ hội và con người tìm thấy nhau. Connecting Talent With Opportunity.</p>
                    </div>
                    <div class="footer-column">
                        <h3>For Job Seekers</h3>
                        <a href="${getRootLink("pages/jobs.html")}">Tìm việc</a>
                        <a href="${getRootLink("pages/categories.html")}">Ngành nghề</a>
                        <a href="${getRootLink("pages/saved.html")}">Việc đã lưu</a>
                        <a href="${getRootLink("pages/applications.html")}">Đơn ứng tuyển</a>
                        <a href="${getRootLink("pages/create-cv.html")}">Tạo CV nháp</a>
                    </div>
                    <div class="footer-column">
                        <h3>For Employers</h3>
                        <a href="${getRootLink("pages/post-job.html")}">Đăng tin tuyển dụng</a>
                        <a href="${getRootLink("pages/companies.html")}">Doanh nghiệp</a>
                        <a href="${getRootLink("pages/contact.html")}">Liên hệ</a>
                        <a href="${getRootLink("pages/admin.html")}">Bảng điều khiển demo</a>
                    </div>
                    <div class="footer-column">
                        <h3>Little Notes</h3>
                        <a href="${getRootLink("pages/career-advice.html")}">Góc ghi chú</a>
                        <a href="${getRootLink("pages/about.html")}">Về Worknest</a>
                        <a href="${getRootLink("pages/register.html")}">Tạo tài khoản demo</a>
                    </div>
                </div>
                <div class="footer-bottom">
                    <span>© 2026 Worknest. A little place for big dreams.</span>
                    <span class="footer-meta">MADE WITH SUNSHINE · NOT A REAL JOB MARKETPLACE</span>
                </div>
            </div>
        </footer>
    `;
}

function updateSavedCount() {
    const count = getSavedJobs().length;
    const savedCount = document.querySelector("#saved-count");

    if (savedCount) {
        savedCount.textContent = count;
    }
}

function updateSaveButtons() {
    const savedJobs = getSavedJobs();

    document.querySelectorAll("[data-save-job]").forEach(function (button) {
        const isSaved = savedJobs.includes(button.dataset.saveJob);
        const job = getJob(button.dataset.saveJob);
        const jobTitle = job ? job.title : "công việc";

        button.classList.toggle("is-saved", isSaved);
        button.setAttribute("aria-pressed", String(isSaved));
        button.setAttribute("aria-label", (isSaved ? "Bỏ lưu " : "Lưu ") + jobTitle);
        if (button.classList.contains("save-button")) {
            button.textContent = isSaved ? "♥" : "♡";
        } else {
            button.textContent = isSaved ? "♥ Đã lưu" : "♡ Lưu công việc";
        }
    });
}

function renderCategoryCards(containerId) {
    const container = document.querySelector("#" + containerId);

    if (!container) {
        return;
    }

    container.innerHTML = worknestCategories.map(function (category, index) {
        return `
            <a class="category-card category-${category.color}" href="${getRootLink("pages/jobs.html")}?category=${category.id}">
                <span class="category-index">0${index + 1} — EXPLORE</span>
                <span class="category-icon">${category.icon}</span>
                <strong>${category.name}</strong>
                <small>${category.sub}</small>
                <span class="category-arrow">↗</span>
            </a>
        `;
    }).join("");
}

function renderJobCard(job) {
    const savedJobs = getSavedJobs();
    const isSaved = savedJobs.includes(job.id);
    const company = getCompany(job.companyId);
    const companyName = company ? company.name : job.company;

    return `
        <article class="job-card">
            <div class="job-card-top">
                <span class="company-mark mark-${job.color}">${job.logo}</span>
                <button class="save-button ${isSaved ? "is-saved" : ""}" type="button" data-save-job="${job.id}" aria-label="${isSaved ? "Bỏ lưu" : "Lưu"} ${job.title}" aria-pressed="${isSaved}">
                    ${isSaved ? "♥" : "♡"}
                </button>
            </div>
            <p class="job-code">WORKNEST ROLE / ${job.id}</p>
            <h3>${job.title}</h3>
            <p class="job-company">${companyName}</p>
            <div class="job-meta">
                <span class="job-chip">⌖ ${job.location}</span>
                <span class="job-chip">${job.type}</span>
            </div>
            <div class="job-card-bottom">
                <span class="job-salary">${job.salary}</span>
                <a class="card-arrow-link" href="${getRootLink("pages/job-detail.html")}?id=${job.id}">Xem chi tiết ↗</a>
            </div>
        </article>
    `;
}

function renderCompanyCard(company) {
    return `
        <a class="company-card" href="${getRootLink("pages/company-detail.html")}?id=${company.id}">
            <span class="company-mark mark-${company.color}">${company.mark}</span>
            <p class="company-index">COMPANY / ${company.id}</p>
            <h3>${company.name}</h3>
            <p>${company.category} · ${company.location}</p>
            <span class="company-jobs">${company.jobs} vị trí đang mở ↗</span>
        </a>
    `;
}

function renderArticleCard(article, index) {
    const colors = ["blue", "pink", "yellow"];
    const color = colors[index % colors.length];

    return `
        <article class="article-card">
            <div class="article-art ${color}">
                <span>${article.number}</span>
            </div>
            <div class="article-card-content">
                <div class="article-meta">
                    <span>${article.category}</span>
                    <span>${article.readTime}</span>
                </div>
                <h3>${article.title}</h3>
                <p>${article.description}</p>
                <a class="article-read-link" href="${getRootLink("pages/article-detail.html")}?id=${article.id}">Đọc bài viết ↗</a>
            </div>
        </article>
    `;
}

function renderHome() {
    const jobsContainer = document.querySelector("#home-jobs");
    const companiesContainer = document.querySelector("#home-companies");
    const articlesContainer = document.querySelector("#home-articles");
    const featuredJobContainer = document.querySelector("#bento-feature-job-content");
    const featuredJobLink = document.querySelector("#bento-feature-job-link");
    const bentoCompaniesContainer = document.querySelector("#bento-companies");
    const bentoArticleContainer = document.querySelector("#bento-article-content");
    const bentoArticleLink = document.querySelector("#bento-journal-link");
    const featuredJob = getAllJobs().find(function (job) {
        return job.featured;
    });

    renderCategoryCards("home-categories");

    if (featuredJobContainer && featuredJob) {
        const company = getCompany(featuredJob.companyId);
        const companyName = company ? company.name : featuredJob.company;

        featuredJobContainer.innerHTML = `
            <h3>${featuredJob.title}</h3>
            <p>${companyName} · ${featuredJob.location}. Một cánh cửa nhỏ để bạn bắt đầu khám phá.</p>
            <div class="bento-feature-meta">
                <span>${featuredJob.type}</span>
                <span>${featuredJob.salary}</span>
            </div>
        `;

        featuredJobLink.href = getRootLink("pages/job-detail.html") + "?id=" + featuredJob.id;
    }

    if (jobsContainer) {
        jobsContainer.innerHTML = getAllJobs().filter(function (job) {
            return job.featured;
        }).slice(0, 3).map(renderJobCard).join("");
    }

    if (companiesContainer) {
        companiesContainer.innerHTML = worknestCompanies.slice(0, 4).map(renderCompanyCard).join("");
    }

    if (bentoCompaniesContainer) {
        bentoCompaniesContainer.innerHTML = worknestCompanies.slice(0, 3).map(renderCompanyCard).join("");
    }

    if (bentoArticleContainer && worknestArticles.length > 0) {
        const article = worknestArticles[0];

        bentoArticleContainer.innerHTML = `
            <h3>${article.title}</h3>
            <p>${article.description}</p>
        `;
        bentoArticleLink.href = getRootLink("pages/article-detail.html") + "?id=" + article.id;
        bentoArticleLink.firstChild.textContent = "Đọc ghi chú ";
    }

    const savedCount = document.querySelector("#saved-job-count");
    const jobCount = document.querySelector("#open-job-count");
    const companyCount = document.querySelector("#company-count");

    if (savedCount) {
        savedCount.textContent = getSavedJobs().length;
    }

    if (jobCount) {
        jobCount.textContent = getAllJobs().length;
    }

    if (companyCount) {
        companyCount.textContent = worknestCompanies.length;
    }

    if (articlesContainer) {
        articlesContainer.innerHTML = worknestArticles.map(renderArticleCard).join("");
    }

    const searchForm = document.querySelector("#home-search-form");

    if (!searchForm) {
        return;
    }

    searchForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const keyword = document.querySelector("#home-keyword").value.trim();
        const location = document.querySelector("#home-location").value;
        const type = document.querySelector("#home-type").value;
        const searchParams = new URLSearchParams();

        if (keyword) {
            searchParams.set("q", keyword);
        }

        if (location !== "all") {
            searchParams.set("location", location);
        }

        if (type !== "all") {
            searchParams.set("type", type);
        }

        window.location.href = "pages/jobs.html?" + searchParams.toString();
    });

    initStorytelling();
}

function initStorytelling() {
    const scenes = document.querySelectorAll("[data-story-scene]");
    const stageImage = document.querySelector("#story-stage-image");
    const stageCount = document.querySelector("#story-stage-count");
    const stageTitle = document.querySelector("#story-stage-title");

    if (!scenes.length || !stageImage || !("IntersectionObserver" in window)) {
        return;
    }

    let activeScene = "1";

    const observer = new IntersectionObserver(function (entries) {
        const visibleScenes = entries.filter(function (entry) {
            return entry.isIntersecting;
        });

        if (!visibleScenes.length) {
            return;
        }

        visibleScenes.sort(function (first, second) {
            return second.intersectionRatio - first.intersectionRatio;
        });

        const scene = visibleScenes[0].target;
        const sceneNumber = scene.dataset.storyScene;

        if (sceneNumber === activeScene) {
            return;
        }

        activeScene = sceneNumber;
        scenes.forEach(function (item) {
            item.classList.toggle("is-active", item === scene);
        });

        stageImage.classList.add("is-changing");
        stageImage.src = scene.dataset.storyImage;
        stageCount.textContent = "0" + sceneNumber + " / 05";
        stageTitle.textContent = scene.dataset.storyTitle;

        window.setTimeout(function () {
            stageImage.classList.remove("is-changing");
        }, 180);
    }, {
        rootMargin: "-42% 0px -42% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1]
    });

    scenes.forEach(function (scene) {
        observer.observe(scene);
    });
}

function filterJobs() {
    const keyword = document.querySelector("#jobs-keyword").value.trim().toLowerCase();
    const location = document.querySelector("#jobs-location").value;
    const type = document.querySelector("#jobs-type").value;
    const category = document.querySelector("#jobs-category").value;
    const sort = document.querySelector("#jobs-sort").value;
    let filteredJobs = getAllJobs();

    filteredJobs = filteredJobs.filter(function (job) {
        const company = getCompany(job.companyId);
        const companyName = company ? company.name : (job.company || "");
        const searchableText = (job.title + " " + companyName + " " + job.description).toLowerCase();
        const matchKeyword = !keyword || searchableText.includes(keyword);
        const matchLocation = location === "all" || job.locationKey === location;
        const matchType = type === "all" || job.typeKey === type;
        const matchCategory = category === "all" || job.category === category;

        return matchKeyword && matchLocation && matchType && matchCategory;
    });

    if (sort === "salary") {
        filteredJobs.sort(function (a, b) {
            return b.salaryNumber - a.salaryNumber;
        });
    }

    if (sort === "title") {
        filteredJobs.sort(function (a, b) {
            return a.title.localeCompare(b.title);
        });
    }

    const list = document.querySelector("#jobs-list");
    const empty = document.querySelector("#jobs-empty");
    const count = document.querySelector("#jobs-results-count");

    list.innerHTML = filteredJobs.map(renderJobCard).join("");
    count.textContent = filteredJobs.length + " cơ hội";
    empty.classList.toggle("hidden", filteredJobs.length > 0);
}

function renderJobsPage() {
    const params = new URLSearchParams(window.location.search);
    const keywordInput = document.querySelector("#jobs-keyword");

    keywordInput.value = params.get("q") || "";
    document.querySelector("#jobs-location").value = params.get("location") || "all";
    document.querySelector("#jobs-type").value = params.get("type") || "all";
    document.querySelector("#jobs-category").value = params.get("category") || "all";

    document.querySelector("#jobs-filter-form").addEventListener("submit", function (event) {
        event.preventDefault();
        filterJobs();
    });

    document.querySelectorAll("#jobs-location, #jobs-type, #jobs-category, #jobs-sort").forEach(function (field) {
        field.addEventListener("change", filterJobs);
    });

    keywordInput.addEventListener("input", filterJobs);
    filterJobs();
}

function renderJobDetail() {
    const params = new URLSearchParams(window.location.search);
    const job = getJob(params.get("id"));
    const heading = document.querySelector("#job-detail-heading");
    const main = document.querySelector("#job-detail-main");
    const aside = document.querySelector("#job-detail-aside");

    if (!job) {
        heading.innerHTML = "<h1>Không tìm thấy <span class='script-word'>công việc.</span></h1>";
        main.innerHTML = "<p>Cơ hội này có thể đã được gỡ khỏi bản demo.</p><a class='button button-blue' href='jobs.html'>Quay lại tìm việc</a>";
        aside.remove();
        return;
    }

    const company = getCompany(job.companyId);
    const companyName = company ? company.name : job.company;
    const saved = getSavedJobs().includes(job.id);

    heading.innerHTML = `
        <div class="detail-heading">
            <span class="company-mark mark-${job.color}">${job.logo}</span>
            <h1>${job.title}</h1>
            <p class="detail-subtitle">${companyName} · ${job.location}</p>
            <div class="detail-tags">
                <span class="job-chip">${job.type}</span>
                <span class="job-chip">${job.salary}</span>
                <span class="job-chip">Thông tin demo</span>
            </div>
        </div>
    `;

    main.innerHTML = `
        <h2>Về công việc này</h2>
        <p>${job.description}</p>
        <h2>Điều bạn sẽ làm</h2>
        <ul>${job.duties.map(function (item) { return "<li>" + item + "</li>"; }).join("")}</ul>
        <h2>Điều chúng mình tìm kiếm</h2>
        <ul>${job.requirements.map(function (item) { return "<li>" + item + "</li>"; }).join("")}</ul>
        <h2>Những điều bạn có thể nhận được</h2>
        <ul>${job.benefits.map(function (item) { return "<li>" + item + "</li>"; }).join("")}</ul>
    `;

    aside.innerHTML = `
        <p class="section-kicker">JOB SNAPSHOT</p>
        <h3>${job.title}</h3>
        <p class="detail-salary">${job.salary}</p>
        <p>${job.location}</p>
        <p>${job.type}</p>
        <p>Nhà tuyển dụng: ${companyName}</p>
        <button class="button button-dark" id="apply-job-button" type="button">Ứng tuyển demo ↗</button>
        <button class="button button-outline" data-save-job="${job.id}" type="button" aria-pressed="${saved}" aria-label="${saved ? "Bỏ lưu" : "Lưu"} ${job.title}">${saved ? "♥ Đã lưu" : "♡ Lưu công việc"}</button>
        <p class="filter-note">Đây là dữ liệu minh họa, chưa gửi hồ sơ tới doanh nghiệp.</p>
    `;

    document.querySelector("#apply-job-button").addEventListener("click", function () {
        const applications = getApplications();
        const alreadyApplied = applications.some(function (application) {
            return application.jobId === job.id;
        });

        if (alreadyApplied) {
            showToast("Bạn đã gửi ứng tuyển demo cho công việc này rồi.");
            return;
        }

        applications.push({
            jobId: job.id,
            title: job.title,
            company: companyName,
            date: new Date().toLocaleDateString("vi-VN"),
            status: "Đã ghi nhận demo"
        });

        saveData("worknest_applications", applications);
        showToast("Đã lưu đơn ứng tuyển demo trên trình duyệt.");
    });
}

function renderCompaniesPage() {
    const container = document.querySelector("#companies-list");
    const searchInput = document.querySelector("#company-search");

    function updateList() {
        const keyword = searchInput.value.trim().toLowerCase();
        const matches = worknestCompanies.filter(function (company) {
            return (company.name + " " + company.category + " " + company.location).toLowerCase().includes(keyword);
        });

        container.innerHTML = matches.map(renderCompanyCard).join("");
    }

    searchInput.addEventListener("input", updateList);
    updateList();
}

function renderCompanyDetail() {
    const params = new URLSearchParams(window.location.search);
    const company = getCompany(params.get("id"));
    const heading = document.querySelector("#company-detail-heading");
    const main = document.querySelector("#company-detail-main");
    const aside = document.querySelector("#company-detail-aside");

    if (!company) {
        heading.innerHTML = "<h1>Chưa tìm thấy <span class='script-word'>doanh nghiệp.</span></h1>";
        main.innerHTML = "<a class='button button-blue' href='companies.html'>Quay lại doanh nghiệp</a>";
        aside.remove();
        return;
    }

    const companyJobs = getAllJobs().filter(function (job) {
        return job.companyId === company.id;
    });

    heading.innerHTML = `
        <div class="company-detail-heading">
            <span class="company-mark mark-${company.color}">${company.mark}</span>
            <div>
                <h1>${company.name}</h1>
                <p>${company.category} · ${company.location}</p>
            </div>
        </div>
    `;

    main.innerHTML = `
        <h2>Về ${company.name}</h2>
        <p>${company.description}</p>
        <h2>Văn hóa đội ngũ</h2>
        <p>${company.culture}</p>
        <h2>Vị trí đang mở</h2>
        <div class="related-job-list">
            ${companyJobs.map(function (job) {
                return `<p><a class="article-read-link" href="job-detail.html?id=${job.id}">${job.title} · ${job.salary} ↗</a></p>`;
            }).join("") || "<p>Chưa có vị trí nào trong bản demo.</p>"}
        </div>
    `;

    aside.innerHTML = `
        <p class="section-kicker">COMPANY SNAPSHOT</p>
        <h3>${company.name}</h3>
        <p>${company.category}</p>
        <p>${company.location}</p>
        <p>${companyJobs.length} vị trí đang có trong dữ liệu demo</p>
        <a class="button button-dark" href="jobs.html">Xem tất cả việc làm ↗</a>
        <p class="filter-note">Hồ sơ doanh nghiệp được tạo để minh họa giao diện.</p>
    `;
}

function renderArticlesPage() {
    const container = document.querySelector("#articles-list");

    if (container) {
        container.innerHTML = worknestArticles.map(renderArticleCard).join("");
    }
}

function renderArticleDetail() {
    const params = new URLSearchParams(window.location.search);
    const article = worknestArticles.find(function (item) {
        return item.id === params.get("id");
    });
    const heading = document.querySelector("#article-detail-heading");
    const body = document.querySelector("#article-detail-body");

    if (!article) {
        heading.innerHTML = "<h1>Không tìm thấy <span class='script-word'>bài viết.</span></h1>";
        body.innerHTML = "<a class='button button-blue' href='career-advice.html'>Quay lại ghi chú</a>";
        return;
    }

    heading.innerHTML = `
        <div class="detail-heading">
            <p class="section-kicker">${article.category} · ${article.date} · ${article.readTime}</p>
            <h1>${article.title}</h1>
            <p class="detail-subtitle">${article.description}</p>
        </div>
    `;

    body.innerHTML = `
        <h2>Một ghi chú nhỏ cho bạn</h2>
        ${article.body.map(function (paragraph) {
            return "<p>" + paragraph + "</p>";
        }).join("")}
    `;
}

function renderSavedPage() {
    const container = document.querySelector("#saved-jobs-list");
    const empty = document.querySelector("#saved-empty");
    const savedIds = getSavedJobs();
    const savedJobs = getAllJobs().filter(function (job) {
        return savedIds.includes(job.id);
    });

    container.innerHTML = savedJobs.map(renderJobCard).join("");
    empty.classList.toggle("hidden", savedJobs.length > 0);
}

function renderApplicationsPage() {
    const container = document.querySelector("#applications-list");
    const empty = document.querySelector("#applications-empty");
    const applications = getApplications();

    container.innerHTML = applications.map(function (application) {
        return `
            <article class="application-card">
                <div>
                    <h3>${application.title}</h3>
                    <p>${application.company} · Gửi ngày ${application.date}</p>
                </div>
                <span class="status-label">${application.status}</span>
            </article>
        `;
    }).join("");

    empty.classList.toggle("hidden", applications.length > 0);
}

function renderAdminPage() {
    const jobs = getAllJobs();
    const companies = worknestCompanies;
    const applications = getApplications();
    const extraJobs = readData("worknest_extra_jobs", []);

    document.querySelector("#admin-job-count").textContent = jobs.length;
    document.querySelector("#admin-company-count").textContent = companies.length;
    document.querySelector("#admin-new-job-count").textContent = extraJobs.length;
    document.querySelector("#admin-application-count").textContent = applications.length;

    const jobsList = document.querySelector("#admin-jobs-list");
    const jobRows = jobs.map(function (job) {
        const company = getCompany(job.companyId);
        const row = document.createElement("tr");
        const titleCell = document.createElement("td");
        const companyCell = document.createElement("td");
        const locationCell = document.createElement("td");
        const typeCell = document.createElement("td");
        const actionCell = document.createElement("td");
        const detailLink = document.createElement("a");

        titleCell.textContent = job.title;
        companyCell.textContent = company ? company.name : (job.company || "—");
        locationCell.textContent = job.location;
        typeCell.textContent = job.type;
        detailLink.className = "admin-row-link";
        detailLink.href = "job-detail.html?id=" + encodeURIComponent(job.id);
        detailLink.textContent = "Chi tiết ↗";
        actionCell.append(detailLink);
        row.append(titleCell, companyCell, locationCell, typeCell, actionCell);

        return row;
    });

    jobsList.replaceChildren.apply(jobsList, jobRows);

    if (jobRows.length === 0) {
        const emptyRow = document.createElement("tr");
        const emptyCell = document.createElement("td");

        emptyCell.colSpan = 5;
        emptyCell.textContent = "Chưa có tin trong dữ liệu demo.";
        emptyRow.append(emptyCell);
        jobsList.append(emptyRow);
    }

    const applicationList = document.querySelector("#admin-applications-list");
    const recentApplications = applications.slice(-4).reverse();

    if (recentApplications.length === 0) {
        const emptyNote = document.createElement("p");
        emptyNote.className = "admin-empty-note";
        emptyNote.textContent = "Chưa có đơn ứng tuyển demo trên trình duyệt này.";
        applicationList.replaceChildren(emptyNote);
    } else {
        const activityItems = recentApplications.map(function (application) {
            const item = document.createElement("article");
            const title = document.createElement("h3");
            const detail = document.createElement("p");
            const status = document.createElement("span");

            item.className = "admin-activity-item";
            title.textContent = application.title;
            detail.textContent = (application.company || "Worknest") + " · " + (application.date || "");
            status.className = "admin-activity-status";
            status.textContent = application.status || "Demo";
            item.append(title, detail, status);

            return item;
        });

        applicationList.replaceChildren.apply(applicationList, activityItems);
    }

    const companyList = document.querySelector("#admin-companies-list");
    const companyItems = companies.map(function (company) {
        const item = document.createElement("a");
        const mark = document.createElement("span");
        const name = document.createElement("strong");
        const category = document.createElement("span");
        const arrow = document.createElement("span");

        item.className = "admin-company-item";
        item.href = "company-detail.html?id=" + encodeURIComponent(company.id);
        mark.className = "company-mark mark-" + company.color;
        mark.textContent = company.mark;
        name.textContent = company.name;
        category.textContent = company.category;
        arrow.textContent = "↗";
        item.append(mark, name, category, arrow);

        return item;
    });

    companyList.replaceChildren.apply(companyList, companyItems);
}

function saveJob(jobId) {
    let savedJobs = getSavedJobs();

    if (savedJobs.includes(jobId)) {
        savedJobs = savedJobs.filter(function (id) {
            return id !== jobId;
        });
        showToast("Đã bỏ lưu công việc.");
    } else {
        savedJobs.push(jobId);
        showToast("Đã lưu công việc vào danh sách của bạn.");
    }

    saveData("worknest_saved_jobs", savedJobs);
    updateSavedCount();
    updateSaveButtons();

    const homeSavedCount = document.querySelector("#saved-job-count");

    if (homeSavedCount) {
        homeSavedCount.textContent = savedJobs.length;
    }

    if (currentPage === "saved") {
        renderSavedPage();
    } else if (currentPage === "jobs") {
        filterJobs();
    } else if (currentPage === "job-detail") {
        renderJobDetail();
    }
}

function renderCategoriesPage() {
    renderCategoryCards("all-categories");
}

function handleContactForm() {
    const form = document.querySelector("#contact-form");

    if (!form) {
        return;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        showToast("Đã nhận lời nhắn demo. Form chưa gửi tới máy chủ.");
        form.reset();
    });
}

function handleLoginForm() {
    const form = document.querySelector("#login-form");

    if (!form) {
        return;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const formData = new FormData(form);
        const user = {
            name: formData.get("name"),
            email: formData.get("email")
        };

        saveData("worknest_demo_user", user);
        showToast("Đăng nhập demo thành công.");

        setTimeout(function () {
            window.location.href = "../index.html";
        }, 900);
    });
}

function handleRegisterForm() {
    const form = document.querySelector("#register-form");

    if (!form) {
        return;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const formData = new FormData(form);
        const user = {
            name: formData.get("name"),
            email: formData.get("email")
        };

        saveData("worknest_demo_user", user);
        showToast("Đã tạo tài khoản demo trên trình duyệt.");

        setTimeout(function () {
            window.location.href = "../index.html";
        }, 900);
    });
}

function handlePostJobForm() {
    const form = document.querySelector("#post-job-form");

    if (!form) {
        return;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const formData = new FormData(form);
        const locationText = formData.get("location");
        const locationMap = {
            "TP. Hồ Chí Minh": "hcm",
            "Hà Nội": "hanoi",
            "Đà Nẵng": "danang",
            "Làm việc từ xa": "remote"
        };
        const typeText = formData.get("type");
        const typeMap = {
            "Full-time": "fulltime",
            "Hybrid": "hybrid",
            "Part-time": "parttime",
            "Internship": "intern"
        };
        const newJob = {
            id: "custom-" + Date.now(),
            title: formData.get("title"),
            company: formData.get("company"),
            category: formData.get("category"),
            location: locationText,
            locationKey: locationMap[locationText],
            type: typeText,
            typeKey: typeMap[typeText],
            salary: formData.get("salary"),
            salaryNumber: 0,
            logo: String(formData.get("company")).charAt(0).toUpperCase(),
            color: "blue",
            featured: false,
            description: formData.get("description"),
            duties: ["Thông tin nhiệm vụ sẽ được cập nhật bởi nhà tuyển dụng."],
            requirements: ["Nhà tuyển dụng sẽ bổ sung yêu cầu chi tiết."],
            benefits: ["Thông tin quyền lợi sẽ được trao đổi trong quy trình tuyển dụng."]
        };
        const extraJobs = readData("worknest_extra_jobs", []);

        extraJobs.push(newJob);
        saveData("worknest_extra_jobs", extraJobs);
        showToast("Đã lưu tin tuyển dụng demo.");
        form.reset();
    });
}

function renderCVPage() {
    const form = document.querySelector("#cv-form");

    if (!form) {
        return;
    }

    const savedCV = readData("worknest_demo_cv", {}) || {};
    const fields = ["name", "headline", "email", "summary", "skills", "education"];
    const preview = {
        name: document.querySelector("#cv-preview-name"),
        headline: document.querySelector("#cv-preview-headline"),
        email: document.querySelector("#cv-preview-email"),
        summary: document.querySelector("#cv-preview-summary"),
        skills: document.querySelector("#cv-preview-skills"),
        education: document.querySelector("#cv-preview-education")
    };
    const placeholders = {
        name: "Tên của bạn",
        headline: "Vai trò bạn đang hướng tới",
        email: "ban@example.com",
        summary: "Một vài dòng về điều bạn yêu thích, những gì bạn đang học và nơi bạn muốn bắt đầu.",
        education: "Thêm một lớp học, hoạt động hoặc dự án bạn muốn chia sẻ."
    };

    fields.forEach(function (fieldName) {
        if (savedCV[fieldName]) {
            form.elements[fieldName].value = savedCV[fieldName];
        }
    });

    function updatePreview() {
        const formData = new FormData(form);

        preview.name.textContent = formData.get("name") || placeholders.name;
        preview.headline.textContent = formData.get("headline") || placeholders.headline;
        preview.summary.textContent = formData.get("summary") || placeholders.summary;
        preview.education.textContent = formData.get("education") || placeholders.education;
        preview.email.textContent = formData.get("email") || placeholders.email;
        preview.email.href = formData.get("email") ? "mailto:" + formData.get("email") : "#";

        const skills = String(formData.get("skills") || "")
            .split(",")
            .map(function (skill) {
                return skill.trim();
            })
            .filter(Boolean)
            .slice(0, 10);

        preview.skills.replaceChildren();

        if (skills.length === 0) {
            skills.push("Kỹ năng của bạn");
        }

        skills.forEach(function (skill) {
            const item = document.createElement("li");
            item.textContent = skill;
            preview.skills.append(item);
        });
    }

    form.addEventListener("input", updatePreview);
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const formData = new FormData(form);
        const cvDraft = {};

        fields.forEach(function (fieldName) {
            cvDraft[fieldName] = String(formData.get(fieldName) || "").trim();
        });

        saveData("worknest_demo_cv", cvDraft);
        showToast("Đã lưu bản nháp trên trình duyệt này.");
    });

    document.querySelector("#cv-print").addEventListener("click", function () {
        window.print();
    });

    updatePreview();
}

document.addEventListener("click", function (event) {
    const saveButton = event.target.closest("[data-save-job]");

    if (saveButton) {
        saveJob(saveButton.dataset.saveJob);
    }
});

renderHeader();
renderFooter();

if (currentPage === "home") {
    renderHome();
}

if (currentPage === "jobs") {
    renderJobsPage();
}

if (currentPage === "job-detail") {
    renderJobDetail();
}

if (currentPage === "categories") {
    renderCategoriesPage();
}

if (currentPage === "companies") {
    renderCompaniesPage();
}

if (currentPage === "company-detail") {
    renderCompanyDetail();
}

if (currentPage === "career-advice") {
    renderArticlesPage();
}

if (currentPage === "article-detail") {
    renderArticleDetail();
}

if (currentPage === "saved") {
    renderSavedPage();
}

if (currentPage === "applications") {
    renderApplicationsPage();
}

if (currentPage === "create-cv") {
    renderCVPage();
}

if (currentPage === "admin") {
    renderAdminPage();
}

handleContactForm();
handleLoginForm();
handleRegisterForm();
handlePostJobForm();
