import { esc } from "../core/utils.js";

export function toast(message, type = "") {
  const root = document.querySelector("#toast-root");
  let toastTimer = null;

  if (!root) {
    console.error("Элемент #toast-root не найден");
    return;
  }

  root.innerHTML = "";
  clearTimeout(toastTimer);

  const element = document.createElement("div");

  element.className = `toast ${type}`;
  element.textContent = message;

  root.append(element);

  setTimeout(() => {
    element.remove();
    toastTimer = null;
  }, 3200);
}

export function modal({
  title,
  subtitle = "",
  content = "",
  submitText = "Сохранить",
  onSubmit,
}) {
  const root = document.querySelector("#modal-root");

  if (!root) {
    console.error("Элемент #modal-root не найден");
    return;
  }

  root.innerHTML = `
    <div class="modal-backdrop">
      <section class="modal">
        <header class="modal-head">
          <div>
            <h2>${esc(title)}</h2>
            <p>${esc(subtitle)}</p>
          </div>

          <button type="button" class="icon-btn" data-close>
            ×
          </button>
        </header>

        <form id="modalForm">
          ${content}

          <footer class="modal-actions">
            <button type="button" class="btn" data-close>
              Отмена
            </button>

            <button class="btn primary" type="submit">
              ${esc(submitText)}
            </button>
          </footer>
        </form>
      </section>
    </div>
  `;

  const closeModal = () => {
    root.innerHTML = "";
  };

  root.querySelectorAll("[data-close]").forEach((button) => {
    button.addEventListener("click", closeModal);
  });

  root.querySelector(".modal-backdrop").addEventListener("click", (event) => {
    if (event.target.classList.contains("modal-backdrop")) {
      closeModal();
    }
  });

  const form = root.querySelector("#modalForm");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const button = event.submitter;

    if (button) {
      button.disabled = true;
    }

    try {
      if (typeof onSubmit === "function") {
        await onSubmit(new FormData(form));
      }

      closeModal();
    } catch (error) {
      toast(error.message || "Ошибка выполнения операции", "error");
    } finally {
      if (button) {
        button.disabled = false;
      }
    }
  });
}

export function emptyState(text = "Нет данных") {
  return `
    <div class="empty-state">
      ${esc(text)}
    </div>
  `;
}

export function toolbar(
  title,
  subtitle,
  buttonLabel,
  buttonId,
  controls = ""
) {
  return `
    <div class="page-heading">
      <div>
        <h1>${esc(title)}</h1>
        <p>${esc(subtitle)}</p>
      </div>

      ${
        buttonLabel
          ? `<button class="btn primary" id="${esc(buttonId)}">
              ＋ ${esc(buttonLabel)}
            </button>`
          : ""
      }
    </div>

    <div class="page-toolbar">
      ${controls}
    </div>
  `;
}
