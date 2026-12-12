// ============================================================
// INM320 - Headless CMS Assignment
// Custom JavaScript for the dashboard page
// Loads dashboard content from a local JSON file and renders the
// KPI cards, Projects table and Orders overview list.
// Also keeps the "Add project" modal form working.
// ============================================================

(function () {
  "use strict";

  // ---------- DOM references ----------
  const kpiContainer = document.getElementById("kpiCards");
  const tableBody = document.getElementById("projectsTableBody");
  const ordersList = document.getElementById("ordersList");

  const form = document.getElementById("projectForm");
  const modalElement = document.getElementById("projectModal");

  // Bootstrap modal instance for the "Add project" dialog
  const projectModal = modalElement ? new bootstrap.Modal(modalElement) : null;

  // The header search is a plain demo field: keep Enter from reloading the page.
  const searchForm = document.querySelector(".search-box");
  if (searchForm) {
    searchForm.addEventListener("submit", function (event) {
      event.preventDefault();
    });
  }

  // ---------- Element builders ----------

  /**
   * Build one KPI card column from a JSON record.
   * Values are inserted with textContent so data can never be
   * executed as HTML.
   */
  function createKpiCard(kpi) {
    const column = document.createElement("div");
    column.className = "col-6 col-lg-3";

    const card = document.createElement("article");
    card.className = "app-card h-100";

    const body = document.createElement("div");
    body.className = "card-body d-flex justify-content-between align-items-center gap-2";

    const textWrap = document.createElement("div");

    const label = document.createElement("p");
    label.className = "kpi-label mb-1";
    label.textContent = kpi.label;

    const value = document.createElement("p");
    value.className = "kpi-value mb-0";
    value.textContent = kpi.value + " ";

    const delta = document.createElement("span");
    delta.className = "kpi-delta " + kpi.trend;
    delta.textContent = kpi.delta;
    value.appendChild(delta);

    textWrap.append(label, value);

    const icon = document.createElement("img");
    icon.className = "kpi-icon";
    icon.src = kpi.icon;
    icon.width = 56;
    icon.height = 56;
    icon.alt = kpi.alt;

    body.append(textWrap, icon);
    card.appendChild(body);
    column.appendChild(card);
    return column;
  }

  /**
   * Build one Projects table row from a JSON record.
   * The same builder is reused by the modal form submission.
   */
  function createProjectRow(project) {
    const row = document.createElement("tr");

    // Company name cell with its brand mark
    const nameCell = document.createElement("th");
    nameCell.scope = "row";

    const badge = document.createElement("img");
    badge.className = "company-mark-img";
    badge.src = project.icon;
    badge.width = 20;
    badge.height = 20;
    badge.alt = project.iconAlt;

    nameCell.append(badge, document.createTextNode(project.name));

    // Members cell with the avatar group
    const membersCell = document.createElement("td");
    const avatarGroup = document.createElement("span");
    avatarGroup.className = "member-avatars";

    project.members.forEach(function (file) {
      const avatar = document.createElement("img");
      avatar.className = "member-avatar";
      avatar.src = "assets/img/" + file;
      avatar.width = 20;
      avatar.height = 20;
      avatar.alt = "Team member avatar";
      avatarGroup.appendChild(avatar);
    });

    membersCell.appendChild(avatarGroup);

    // Budget cell
    const budgetCell = document.createElement("td");
    budgetCell.textContent = project.budget;

    // Completion cell: percentage label above the progress bar
    const completionCell = document.createElement("td");

    const label = document.createElement("p");
    label.className = "completion-label mb-1";
    label.textContent = project.completion + "%";

    const progress = document.createElement("div");
    progress.className = "progress";
    progress.setAttribute("role", "progressbar");
    progress.setAttribute("aria-label", project.name + " completion");
    progress.setAttribute("aria-valuenow", project.completion);
    progress.setAttribute("aria-valuemin", "0");
    progress.setAttribute("aria-valuemax", "100");

    const bar = document.createElement("div");
    bar.className = "progress-bar progress-bar--" + project.completion;
    bar.style.width = project.completion + "%";
    progress.appendChild(bar);

    completionCell.append(label, progress);
    row.append(nameCell, membersCell, budgetCell, completionCell);
    return row;
  }

  /** Build one Orders overview list item from a JSON record. */
  function createOrderItem(order) {
    const item = document.createElement("li");
    item.className = order.wide ? "order-item is-xl" : "order-item";

    const icon = document.createElement("img");
    icon.className = order.wide ? "order-icon-img is-xl" : "order-icon-img";
    icon.src = order.icon;
    icon.width = order.wide ? 20 : 16;
    icon.height = order.wide ? 20 : 16;
    icon.alt = order.alt;

    const wrapper = document.createElement("div");

    const title = document.createElement("p");
    title.className = "order-title mb-1";
    title.textContent = order.title;

    const time = document.createElement("p");
    time.className = "order-time mb-0";
    time.textContent = order.time;

    wrapper.append(title, time);
    item.append(icon, wrapper);
    return item;
  }

  // ---------- Rendering ----------

  function renderKpis(kpis) {
    kpis.forEach(function (kpi) {
      kpiContainer.appendChild(createKpiCard(kpi));
    });
  }

  function renderProjects(projects) {
    projects.forEach(function (project) {
      tableBody.appendChild(createProjectRow(project));
    });
  }

  function renderOrders(orders) {
    orders.forEach(function (order) {
      ordersList.appendChild(createOrderItem(order));
    });
  }

  // ---------- Load content from the local JSON file ----------

  fetch("assets/data/dashboard.json")
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Could not load dashboard data: " + response.status);
      }
      return response.json();
    })
    .then(function (data) {
      renderKpis(data.kpis);
      renderProjects(data.projects);
      renderOrders(data.orders);
    })
    .catch(function (error) {
      console.error("Dashboard data error:", error);
    });

  // ---------- Modal form: add a new project row ----------

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    event.stopPropagation();

    // Native browser validation, styled by Bootstrap
    if (!projectModal) {
      return;
    }

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    const name = document.getElementById("projectName").value.trim();
    const budget = document.getElementById("projectBudget").value;
    const stage = document.getElementById("projectStage").value;

    const newProject = {
      name: name,
      icon: "assets/icons/proj/proj-sketch.svg",
      iconAlt: "New project company mark",
      members: ["avatar-2.png"],
      budget: "$" + Number(budget).toLocaleString("en-CA"),
      completion: Number(stage)
    };

    tableBody.appendChild(createProjectRow(newProject));

    form.reset();
    form.classList.remove("was-validated");
    projectModal.hide();
  });
})();
