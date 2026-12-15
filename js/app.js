import { statusLabels, machineImages } from "./machines.js";
import {
  getMachines,
  createMachine,
  updateMachine,
  changeMachineStatus,
  deleteMachine,
} from "./api.js";

let machines = [];
let editingId = null;
let busy = false;
let loaded = false;
let deletingMachine = null;
const filters = { search: "", type: "all", status: "all", sort: "name" };

// Vecka 4: bearbeta en array med funktioner, loopar och villkor.
function countByStatus(machineList, status) {
  let count = 0;
  for (const machine of machineList) {
    if (machine.status === status) count += 1;
  }
  return count;
}

function describeMachine(machine) {
  return `${machine.name} (${machine.type}) – ${statusLabels[machine.status]}`;
}

// Vecka 5: bygg element med DOM. textContent visar text som text.
function element(tag, className = "", text = "") {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

function createMachineCard(machine) {
  const card = element("article", "machine-card");
  card.dataset.machineId = machine.id;
  const picture = element("div", "machine-image");
  const badge = element(
    "span",
    `status-badge ${machine.status}`,
    statusLabels[machine.status],
  );
  const image = element("img");
  image.src = machineImages[machine.type];
  image.alt = `Illustration av en ${machine.type.toLocaleLowerCase("sv-SE")}`;
  image.width = 640;
  image.height = 400;
  image.loading = "lazy";
  const displayId = /^m\d+$/.test(machine.id)
    ? `MD-${machine.id.slice(1).padStart(3, "0")}`
    : machine.id.slice(0, 8).toUpperCase();
  picture.append(badge, image, element("span", "machine-id", displayId));
  const body = element("div", "machine-body");
  const heading = element("h3", "", machine.name);
  const specs = element("dl", "machine-specs");
  for (const [label, value] of [
    ["Vikt", machine.weight],
    ["Årsmodell", machine.year],
  ]) {
    const group = element("div");
    group.append(element("dt", "", label), element("dd", "", value));
    specs.append(group);
  }
  const bottom = element("div", "machine-bottom");
  const price = element(
    "p",
    "price",
    `${machine.price.toLocaleString("sv-SE")} `,
  );
  price.append(element("span", "", "kr / dag"));
  bottom.append(price);
  const statusButton = element("button", "text-button", "Byt status ↻");
  statusButton.type = "button";
  statusButton.setAttribute("aria-label", `Byt status för ${machine.name}`);
  statusButton.addEventListener("click", async () => {
    if (busy) return;
    const statuses = Object.keys(statusLabels);
    const nextIndex = (statuses.indexOf(machine.status) + 1) % statuses.length;
    setBusy(true);
    try {
      const saved = await changeMachineStatus(machine.id, statuses[nextIndex]);
      machines = machines.map((item) => (item.id === saved.id ? saved : item));
      renderMachines();
      showFeedback(`${saved.name}: ${statusLabels[saved.status]}.`);
    } catch (error) {
      showFeedback(`Kunde inte ändra status. ${error.message}`, "error");
    } finally {
      setBusy(false);
      const currentCard = [...document.querySelectorAll(".machine-card")].find(
        (item) => item.dataset.machineId === machine.id,
      );
      (
        currentCard?.querySelector('[aria-label^="Byt status"]') ||
        document.querySelector("#result-summary")
      ).focus();
    }
  });
  const editButton = element("button", "text-button", "Redigera ↗");
  editButton.type = "button";
  editButton.setAttribute("aria-label", `Redigera ${machine.name}`);
  editButton.addEventListener("click", () => openEditor(machine));
  bottom.append(editButton);
  body.append(
    element("p", "machine-type", machine.type.toLocaleUpperCase("sv-SE")),
    heading,
    specs,
    bottom,
  );
  const actions = element("div", "machine-actions");
  const removeButton = element(
    "button",
    "text-button delete-button",
    "Ta bort",
  );
  removeButton.type = "button";
  removeButton.setAttribute("aria-label", `Ta bort ${machine.name}`);
  removeButton.addEventListener("click", () => {
    deletingMachine = machine;
    document.querySelector("#delete-description").textContent =
      `Vill du ta bort ${machine.name} från maskinparken? Detta går inte att ångra.`;
    document.querySelector("#delete-error").textContent = "";
    deleteDialog.showModal();
    document.querySelector("#cancel-delete").focus();
  });
  actions.append(statusButton, removeButton);
  body.append(actions);
  card.append(picture, body);
  return card;
}

function renderMachines() {
  const grid = document.querySelector("#machine-grid");
  const activeLabel = grid.contains(document.activeElement)
    ? document.activeElement.getAttribute("aria-label")
    : null;
  const visible = machines.filter((machine) => {
    const matchesSearch = `${machine.name} ${machine.type}`
      .toLocaleLowerCase("sv-SE")
      .includes(filters.search);
    return (
      matchesSearch &&
      (filters.type === "all" || machine.type === filters.type) &&
      (filters.status === "all" || machine.status === filters.status)
    );
  });
  visible.sort((a, b) =>
    filters.sort === "price"
      ? a.price - b.price
      : a.name.localeCompare(b.name, "sv"),
  );
  grid.replaceChildren(...visible.map(createMachineCard));
  if (activeLabel) {
    const replacement = [...grid.querySelectorAll("button")].find(
      (button) => button.getAttribute("aria-label") === activeLabel,
    );
    (replacement || document.querySelector("#result-summary")).focus();
  }
  document.querySelector("#empty-state").hidden = visible.length > 0;
  document.querySelector("#result-summary").textContent =
    `Visar ${visible.length} av ${machines.length} maskiner`;
  document.querySelector("#stat-total").textContent = machines.length;
  document.querySelector("#machine-count").textContent = visible.length;
  for (const status of Object.keys(statusLabels)) {
    document.querySelector(`#stat-${status}`).textContent = countByStatus(
      machines,
      status,
    );
  }
}

document.querySelector("#search").addEventListener("input", (event) => {
  filters.search = event.target.value.trim().toLocaleLowerCase("sv-SE");
  renderMachines();
});
document.querySelector("#type-filter").addEventListener("change", (event) => {
  filters.type = event.target.value;
  renderMachines();
});
document.querySelector("#sort").addEventListener("change", (event) => {
  filters.sort = event.target.value;
  renderMachines();
});
document.querySelectorAll("[data-status]").forEach((button) => {
  button.addEventListener("click", () => {
    filters.status = button.dataset.status;
    document
      .querySelectorAll("[data-status]")
      .forEach((tab) =>
        tab.setAttribute("aria-pressed", String(tab === button)),
      );
    renderMachines();
  });
});
function resetFilters() {
  filters.search = "";
  filters.type = "all";
  filters.status = "all";
  filters.sort = "name";
  document.querySelector("#search").value = "";
  document.querySelector("#type-filter").value = "all";
  document.querySelector("#sort").value = "name";
  document
    .querySelectorAll("[data-status]")
    .forEach((tab) =>
      tab.setAttribute("aria-pressed", String(tab.dataset.status === "all")),
    );
  renderMachines();
}
document
  .querySelector("#reset-filters")
  .addEventListener("click", resetFilters);

const dialog = document.querySelector("#machine-dialog");
const form = document.querySelector("#machine-form");
document.querySelector("#machine-year").max = new Date().getFullYear() + 1;

document.querySelector("#add-machine").addEventListener("click", () => {
  openEditor();
});

function openEditor(machine = null) {
  if (busy) return;
  editingId = machine?.id ?? null;
  form.reset();
  if (machine) {
    for (const field of ["name", "type", "status", "weight", "year", "price"]) {
      form.elements[field].value = machine[field];
    }
  }
  document.querySelector("#dialog-title").textContent = machine
    ? "Redigera maskin"
    : "Lägg till maskin";
  document.querySelector("#save-machine").textContent = machine
    ? "Spara ändringar"
    : "Lägg till maskin";
  document.querySelector("#form-error").textContent = "";
  dialog.showModal();
  document.querySelector("#machine-name").focus();
}

function setBusy(value) {
  busy = value;
  document
    .querySelectorAll(
      "#add-machine, #machine-grid button, #machine-form button, #machine-form input, #machine-form select, #confirm-delete, #cancel-delete, .toolbar input, .toolbar select, [data-status], #reset-filters",
    )
    .forEach((control) => {
      control.disabled = value;
    });
  if (!loaded) {
    document
      .querySelectorAll(
        "#add-machine, .toolbar input, .toolbar select, [data-status], #reset-filters",
      )
      .forEach((control) => {
        control.disabled = true;
      });
  }
  document.querySelector("#save-machine").textContent = value
    ? "Sparar…"
    : editingId
      ? "Spara ändringar"
      : "Lägg till maskin";
}

function showFeedback(message, kind = "success") {
  const feedback = document.querySelector("#feedback");
  feedback.textContent = message;
  feedback.dataset.kind = kind;
}
document
  .querySelector("#close-dialog")
  .addEventListener("click", () => dialog.close());
document
  .querySelector("#cancel-dialog")
  .addEventListener("click", () => dialog.close());
const deleteDialog = document.querySelector("#delete-dialog");
for (const modal of [dialog, deleteDialog]) {
  modal.addEventListener("cancel", (event) => {
    if (busy) event.preventDefault();
  });
  modal.addEventListener("close", () => {
    if (document.activeElement === document.body)
      document.querySelector("#add-machine").focus();
  });
}
document
  .querySelector("#cancel-delete")
  .addEventListener("click", () => deleteDialog.close());
document
  .querySelector("#confirm-delete")
  .addEventListener("click", async () => {
    if (busy || !deletingMachine) return;
    setBusy(true);
    document.querySelector("#delete-error").textContent = "";
    try {
      await deleteMachine(deletingMachine.id);
      machines = machines.filter(
        (machine) => machine.id !== deletingMachine.id,
      );
      renderMachines();
      deleteDialog.close();
      queueMicrotask(() => document.querySelector("#add-machine").focus());
      showFeedback(`${deletingMachine.name} har tagits bort.`);
    } catch (error) {
      document.querySelector("#delete-error").textContent =
        `Kunde inte ta bort maskinen. ${error.message}`;
    } finally {
      setBusy(false);
      if (deleteDialog.open) document.querySelector("#confirm-delete").focus();
    }
  });
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (busy || !form.reportValidity()) return;
  const data = new FormData(form);
  const machine = {
    name: data.get("name").trim(),
    type: data.get("type"),
    status: data.get("status"),
    weight: data.get("weight").trim(),
    year: Number(data.get("year")),
    price: Number(data.get("price")),
  };
  if (machine.name.length < 2 || !machine.weight) {
    document.querySelector("#form-error").textContent =
      "Ange ett namn med minst två tecken och en vikt.";
    return;
  }
  setBusy(true);
  document.querySelector("#form-error").textContent = "";
  try {
    const saved = editingId
      ? await updateMachine(editingId, machine)
      : await createMachine(machine);
    if (editingId)
      machines = machines.map((item) => (item.id === editingId ? saved : item));
    else {
      machines.push(saved);
      resetFilters();
    }
    renderMachines();
    dialog.close();
    queueMicrotask(() => {
      const editedCard = [...document.querySelectorAll(".machine-card")].find(
        (card) => card.dataset.machineId === saved.id,
      );
      (
        editedCard?.querySelector('[aria-label^="Redigera"]') ||
        document.querySelector("#add-machine")
      ).focus();
    });
    showFeedback(
      `${saved.name} har ${editingId ? "uppdaterats" : "lagts till"}.`,
    );
  } catch (error) {
    document.querySelector("#form-error").textContent =
      `Kunde inte spara. ${error.message}`;
  } finally {
    setBusy(false);
    if (dialog.open) document.querySelector("#save-machine").focus();
  }
});

async function loadMachines() {
  if (busy) return;
  setBusy(true);
  const feedback = document.querySelector("#feedback");
  const retry = document.querySelector("#retry-load");
  document.querySelector("#machine-grid").replaceChildren();
  document.querySelector("#empty-state").hidden = true;
  document.querySelector("#machine-grid").setAttribute("aria-busy", "true");
  document.querySelector("#result-summary").textContent =
    "Hämtar maskinparken…";
  document
    .querySelectorAll(".stat-card > strong, #machine-count")
    .forEach((node) => {
      node.textContent = "–";
    });
  retry.hidden = true;
  feedback.textContent = "Hämtar maskiner…";
  feedback.dataset.kind = "info";
  try {
    machines = await getMachines();
    loaded = true;
    renderMachines();
    feedback.textContent = "";
  } catch (error) {
    feedback.textContent = `${error.message} Kontrollera att övningsservern körs och försök igen.`;
    feedback.dataset.kind = "error";
    retry.hidden = false;
    document.querySelector("#result-summary").textContent =
      "Maskinparken kunde inte hämtas";
  } finally {
    document.querySelector("#machine-grid").setAttribute("aria-busy", "false");
    setBusy(false);
  }
}

document.querySelector("#retry-load").addEventListener("click", loadMachines);
loadMachines();
