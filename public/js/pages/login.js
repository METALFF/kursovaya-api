
import { api, setToken } from "../core/api.js";
import { toast } from "../components/ui.js";

export function renderLogin(root, onSuccess) {
  root.innerHTML = `
    <div class="login-screen">
      <form class="login-card" id="loginForm">
        <div class="brand-logo">W</div>

        <h1>Вход в Warehouse</h1>
        <p>Авторизуйтесь для работы со складом</p>

        <label class="field">
          Email
          <input
            name="email"
            type="email"
            required
            autocomplete="username"
          >
        </label>

        <label class="field">
          Пароль
          <input
            name="password"
            type="password"
            required
            autocomplete="current-password"
          >
        </label>

        <button class="btn primary full" type="submit">
          Войти
        </button>

        <div class="login-note">
          Нет аккаунта?
          <a href="#register">Зарегистрироваться</a>
        </div>
      </form>
    </div>
  `;

  const form = root.querySelector("#loginForm");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;

    try {
      const formData = new FormData(form);

      const response = await api.post("/auth/login", {
        email: formData.get("email"),
        password: formData.get("password"),
      });

      const data = response?.data ?? response;

      const token =
        data?.token ??
        data?.accessToken;

      if (!token) {
        throw new Error(
          "Сервер не вернул JWT-токен. Проверь структуру ответа."
        );
      }

      setToken(token);
      onSuccess(data);
    } catch (error) {
      toast(error.message || "Ошибка авторизации", "error");
    } finally {
      button.disabled = false;
    }
  });
}
