
import { api, getToken, clearToken } from "./core/api.js";
import { shell } from "./components/layout.js";
import { renderRegister } from "./pages/register.js";
import { renderLogin } from "./pages/login.js";
import { renderProducts } from "./pages/products.js";
import { renderResource } from "./pages/resource.js";
import { renderSupplies } from "./pages/supplies.js";
import { renderDashboard } from "./pages/dashboard.js";
import { renderSettings } from "./pages/settings.js";
import { toast } from "./components/ui.js";

const app = document.querySelector("#app");

const pages = {
  dashboard: {
    title: "Dashboard",
    render: renderDashboard,
  },

  products: {
    title: "Товары",
    render: renderProducts,
  },

  categories: {
    title: "Категории",
    render: (root) => renderResource(root, "categories"),
  },

  suppliers: {
    title: "Поставщики",
    render: (root) => renderResource(root, "suppliers"),
  },

  supplies: {
    title: "Поставки",
    render: renderSupplies,
  },

  movements: {
    title: "Движения склада",
    render: (root) => renderResource(root, "movements"),
  },

  users: {
    title: "Пользователи",
    render: (root) => renderResource(root, "users"),
  },

  settings: {
    title: "Настройки",
    render: renderSettings,
  },

  analytics: {
    title: "Аналитика",
    render: renderDashboard,
  },
};

let user = null;

async function start() {
  if (!getToken()) {
      location.hash = "#register";
      route();
      return;
  }

  route();

  try {
    user = await api.get("/auth/me");

    const currentUser = user.user || user.data || user;

    const name =
      currentUser.name ||
      currentUser.email ||
      "Пользователь";

    const userName = document.querySelector("#userName");
    const userRole = document.querySelector("#userRole");
    const userAvatar = document.querySelector("#userAvatar");

    if (userName) {
      userName.textContent = name;
    }

    if (userRole) {
      userRole.textContent =
        currentUser.role || "Складская система";
    }

    if (userAvatar) {
      userAvatar.textContent = name
        .charAt(0)
        .toUpperCase();
    }
  } catch (error) {
    console.warn(
      "Не удалось получить данные пользователя:",
      error
    );
  }
}

function route() {
  const key =
    location.hash.replace("#", "") || "dashboard";

  if (key === "register") {
    renderRegister(app);
    return;
  }

  if (!getToken()) {
    if (key === "login") {
        renderLogin(app, () => {
            location.hash = "#dashboard";
            route();
        });
    } else {
        renderRegister(app);
    }

    return;
  }

  const page = pages[key] || pages.dashboard;

  app.innerHTML = shell(key);

  const content = document.querySelector("#pageContent");
  const crumbTitle = document.querySelector("#crumbTitle");
  const reloadButton = document.querySelector("#reloadPage");
  const logoutButton = document.querySelector("#logoutBtn");

  if (crumbTitle) {
    crumbTitle.textContent = page.title;
  }

  if (reloadButton) {
    reloadButton.onclick = () => {
      page.render(content);
    };
  }

  if (logoutButton) {
    logoutButton.onclick = () => {
      clearToken();
      user = null;

      location.hash = "#login";
      route();
    };
  }

  if (user) {
    const currentUser = user.user || user.data || user;

    const name =
      currentUser.name ||
      currentUser.email ||
      "Пользователь";

    const userName = document.querySelector("#userName");
    const userRole = document.querySelector("#userRole");
    const userAvatar = document.querySelector("#userAvatar");

    if (userName) {
      userName.textContent = name;
    }

    if (userRole) {
      userRole.textContent =
        currentUser.role || "Складская система";
    }

    if (userAvatar) {
      userAvatar.textContent = name
        .charAt(0)
        .toUpperCase();
    }
  }

  if (content) {
    page.render(content);
  }
}

window.addEventListener("hashchange", route);

window.addEventListener(
  "warehouse:unauthorized",
  () => {
    toast(
      "Сессия истекла. Войдите снова.",
      "error"
    );

    clearToken();
    user = null;

    location.hash = "#login";
    route();
  }
);

start();