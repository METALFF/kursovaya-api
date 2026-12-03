import { getToken, clearToken } from "../core/api.js";
import { toast } from "../components/ui.js";

export function renderSettings(root) {
  root.innerHTML = `
    <div class="page-heading">
      <div>
        <h1>Настройки</h1>
        <p>Параметры интерфейса и сессии</p>
      </div>
    </div>

    <section class="panel settings-card">
      <h2>Подключение</h2>

      <p>
        API:
        <code>http://localhost:3000/api</code>
      </p>

      <p>
        JWT:
        ${getToken() ? "Токен сохранён в localStorage" : "Токен не найден"}
      </p>

      <button class="btn" id="clearSession">
        Выйти из системы
      </button>
    </section>
  `;

  const logoutButton = root.querySelector("#clearSession");

  logoutButton.addEventListener("click", () => {
    clearToken();

    location.hash = "#login";

    toast("Сессия завершена");
  });
}