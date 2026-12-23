// 1. 一键复制邮箱
document.querySelectorAll(".copy-email-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const email = btn.getAttribute("data-email");
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const input = document.createElement("input");
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }

    btn.classList.add("copied");
    const textEl = btn.querySelector(".cta-text");
    const orig = textEl ? textEl.textContent : "";
    if (textEl) textEl.textContent = "已复制邮箱：wangsixuan709@gmail.com";

    window.setTimeout(() => {
      btn.classList.remove("copied");
      if (textEl) textEl.textContent = orig;
    }, 1800);
  });
});

// 2. 分类 Tab 过滤（全部 / 论文 / 开源项目 / 发明专利）
const tabItems = Array.from(document.querySelectorAll(".tab-item"));
const columnsEl = document.getElementById("contentColumns");
const panels = Array.from(document.querySelectorAll(".feed-panel"));
const rightCards = Array.from(document.querySelectorAll(".repo-card"));

tabItems.forEach((tab) => {
  tab.addEventListener("click", () => {
    const filter = tab.getAttribute("data-filter");
    tabItems.forEach((t) => t.classList.toggle("active", t === tab));

    if (filter === "all") {
      columnsEl.classList.remove("single-col");
      panels.forEach((p) => (p.hidden = false));
      rightCards.forEach((c) => (c.hidden = false));
      return;
    }

    columnsEl.classList.add("single-col");
    panels.forEach((panel) => {
      const cats = (panel.getAttribute("data-category") || "").split(" ");
      panel.hidden = !cats.includes(filter);
    });

    if (filter === "projects" || filter === "patents") {
      rightCards.forEach((card) => {
        card.hidden = card.getAttribute("data-item-type") !== filter;
      });
    } else {
      rightCards.forEach((card) => (card.hidden = false));
    }
  });
});

// 3. 详情弹窗
function openModal(id) {
  document.querySelectorAll(".modal-backdrop").forEach((m) => (m.hidden = true));
  const target = document.getElementById(id);
  if (target) target.hidden = false;
}

document.querySelectorAll("[data-modal]").forEach((el) => {
  el.addEventListener("click", () => {
    const id = el.getAttribute("data-modal");
    if (id) openModal(id);
  });
});

document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) backdrop.hidden = true;
  });
  const closeBtn = backdrop.querySelector(".modal-close");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      backdrop.hidden = true;
    });
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.querySelectorAll(".modal-backdrop").forEach((m) => (m.hidden = true));
  }
});
