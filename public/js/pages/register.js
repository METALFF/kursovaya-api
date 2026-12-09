
import { api } from "../core/api.js";
import { toast } from "../components/ui.js";

export function renderRegister(root) {
  root.innerHTML = `
    <div class="login-screen">
      <form class="login-card" id="registerForm">
        <div class="brand-logo">W</div>

        <h1>Регистрация</h1>
        <p>Создайте аккаунт для работы со складом</p>

        <label class="field">
          Имя
          <input
            name="name"
            type="text"
            placeholder="Ваше имя"
            minlength="2"
            maxlength="50"
            autocomplete="name"
            required
          >
        </label>

        <label class="field">
          Email
          <input
            name="email"
            type="email"
            placeholder="example@mail.com"
            autocomplete="email"
            required
          >
        </label>

        <label class="field">
          Пароль
          <input
            name="password"
            type="password"
            placeholder="Минимум 8 символов"
            minlength="8"
            autocomplete="new-password"
            required
          >
        </label>

        <label class="field">
          Повторите пароль
          <input
            name="confirmPassword"
            type="password"
            placeholder="Повторите пароль"
            minlength="8"
            autocomplete="new-password"
            required
          >
        </label>

        <button class="btn primary full" type="submit">
          Создать аккаунт
        </button>

        <div class="login-note">
          Уже есть аккаунт?
          <a href="#login">Войти</a>
        </div>
      </form>
    </div>
  `;

  const form = root.querySelector("#registerForm");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const button = form.querySelector('button[type="submit"]');
    const formData = new FormData(form);

    const name = formData.get("name").trim();
    const email = formData.get("email").trim().toLowerCase();
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (password !== confirmPassword) {
      toast("Пароли не совпадают", "error");
      return;
    }

    button.disabled = true;
    button.textContent = "Регистрация...";

    try {
      await api.post("/auth/register", {
        name,
        email,
        password
      });

      toast("Аккаунт успешно создан");

      location.hash = "#login";
    } catch (error) {
      toast(error.message || "Ошибка регистрации", "error");
    } finally {
      button.disabled = false;
      button.textContent = "Создать аккаунт";
    }
  });
}