
import { esc } from "../core/utils.js";

const nav = [
  {
    label: "ОБЗОР",
    items: [
      ["dashboard", "▦", "Dashboard"],
      ["analytics", "⌁", "Аналитика"],
    ],
  },
  {
    label: "СКЛАД",
    items: [
      ["products", "▤", "Товары"],
      ["categories", "◇", "Категории"],
      ["suppliers", "♧", "Поставщики"],
      ["supplies", "↥", "Поставки"],
      ["movements", "⇄", "Движения склада"],
    ],
  },
  {
    label: "СИСТЕМА",
    items: [
      ["users", "♙", "Пользователи"],
      ["settings", "⚙", "Настройки"],
    ],
  },
];

export function shell(active) {
  const activePage = String(active || "");

  return `
    <div class="app-shell">
      <aside class="rail">
        <div class="rail-logo">W</div>

        <a
          class="${activePage === "products" ? "rail-active" : ""}"
          href="#products"
          title="Товары"
        >▤</a>

        <a
          class="${activePage === "supplies" ? "rail-active" : ""}"
          href="#supplies"
          title="Поставки"
        >↥</a>

        <a
          class="${activePage === "movements" ? "rail-active" : ""}"
          href="#movements"
          title="Движения"
        >⇄</a>

        <div class="rail-bottom">
          <a
            class="${activePage === "settings" ? "rail-active" : ""}"
            href="#settings"
            title="Настройки"
          >⚙</a>
        </div>
      </aside>

      <aside class="sidebar">
        <div class="brand">
          <span class="brand-logo">W</span>
          <b>WAREHOUSE</b>
        </div>

        ${nav
          .map(
            (group) => `
              <section class="nav-group">
                <div class="nav-caption">
                  ${esc(group.label)}
                </div>

                ${group.items
                  .map(
                    ([key, icon, label]) => `
                      <a
                        class="nav-link ${
                          activePage === key ? "selected" : ""
                        }"
                        href="#${esc(key)}"
                      >
                        <span class="nav-icon">${icon}</span>
                        ${esc(label)}
                      </a>
                    `
                  )
                  .join("")}
              </section>
            `
          )
          .join("")}

        <div class="sidebar-user">
          <div class="avatar" id="userAvatar">A</div>

          <div class="user-meta">
            <b id="userName">Администратор</b>
            <small id="userRole">Складская система</small>
          </div>

          <button class="dots" id="logoutBtn" title="Выйти">
            ↪
          </button>
        </div>
      </aside>

      <main class="main">
        <header class="topbar">
          <div class="crumb">
            <span>Склад</span>
            <i>/</i>
            <b id="crumbTitle">${esc(activePage)}</b>
          </div>

          <div class="top-actions">
            <span class="api-status">
              <i></i>
              API
            </span>

            <button
              class="icon-btn"
              id="reloadPage"
              title="Обновить данные"
            >↻</button>
          </div>
        </header>

        <div id="pageContent" class="page-content"></div>
      </main>
    </div>
  `;
}
