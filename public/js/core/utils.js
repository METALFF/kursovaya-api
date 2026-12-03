
export const $ = (selector, root = document) => {
  const normalizedSelector = selector.startsWith("#")
    ? selector
    : `#${selector}`;

  return root.querySelector(normalizedSelector);
};

export const esc = (value = "") =>
  String(value ?? "").replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });

export const money = (value) => {
  const amount = Number(value);

  return Number.isFinite(amount)
    ? new Intl.NumberFormat("ru-KZ", {
        maximumFractionDigits: 2,
      }).format(amount) + " ₸"
    : "—";
};

export const date = (value) =>
  value
    ? new Date(value).toLocaleDateString("ru-KZ", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";

export const dateTime = (value) =>
  value ? new Date(value).toLocaleString("ru-KZ") : "—";

export const number = (value) =>
  Number(value || 0).toLocaleString("ru-KZ");

export const idOf = (item) => Number(item?.id);

export function statusPill(label, kind = "") {
  return `
    <span class="pill ${esc(kind)}">
      ${esc(label)}
    </span>
  `;
}

export function formField(
  label,
  id,
  type = "text",
  value = "",
  attrs = ""
) {
  return `
    <label class="field">
      ${esc(label)}
      <input
        id="${esc(id)}"
        type="${esc(type)}"
        value="${esc(value)}"
        ${attrs}
      >
    </label>
  `;
}

export function selectField(
  label,
  id,
  options,
  value = ""
) {
  return `
    <label class="field">
      ${esc(label)}

      <select id="${esc(id)}" required>
        <option value="">Выбрать…</option>

        ${options
          .map(
            (option) => `
              <option
                value="${esc(option.value)}"
                ${
                  String(option.value) === String(value)
                    ? "selected"
                    : ""
                }
              >
                ${esc(option.label)}
              </option>
            `
          )
          .join("")}
      </select>
    </label>
  `;
}

export function confirmAction(message) {
  return window.confirm(message);
}
