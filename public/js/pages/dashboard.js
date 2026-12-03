
import { api, unwrap } from "../core/api.js";
import { $, number, esc } from "../core/utils.js";
import { emptyState } from "../components/ui.js";

export async function renderDashboard(root) {
  root.innerHTML = `
    <div class="page-heading">
      <div>
        <h1>Dashboard</h1>
        <p>Сводная информация о состоянии склада</p>
      </div>

      <button class="btn" id="dashRefresh">
        ↻ Обновить
      </button>
    </div>

    <div id="dashStats" class="stats-grid"></div>

    <div class="dashboard-grid">
      <section class="panel">
        <div class="panel-toolbar">
          <h2>Товары с низким остатком</h2>
        </div>

        <div id="lowTable" class="dash-list"></div>
      </section>

      <section class="panel">
        <div class="panel-toolbar">
          <h2>Последние поставки</h2>
        </div>

        <div id="recentSupplies" class="dash-list"></div>
      </section>
    </div>
  `;

  const load = async () => {
    const stats = $("#dashStats", root);
    const lowTable = $("#lowTable", root);
    const recentSupplies = $("#recentSupplies", root);
    const refreshButton = $("#dashRefresh", root);

    refreshButton.disabled = true;

    try {
      const [productsResponse, categoriesResponse, suppliesResponse, movementsResponse] =
        await Promise.all([
          api.get("/products"),
          api.get("/categories"),
          api.get("/supplies"),
          api.get("/movements"),
        ]);

      const products = unwrap(productsResponse, "products");
      const categories = unwrap(categoriesResponse, "categories");
      const supplies = unwrap(suppliesResponse, "supplies");
      const movements = unwrap(movementsResponse, "movements");

      const activeProducts = products.filter(
        (product) => product.isActive
      );

      const lowStockProducts = activeProducts.filter(
        (product) => Number(product.quantity) <= Number(product.minStock)
      );

      const statItems = [
        ["Активные товары", activeProducts.length],
        ["Категории", categories.length],
        ["Поставки", supplies.length],
        ["Движения", movements.length],
      ];

      stats.innerHTML = statItems
        .map(
          ([title, value]) => `
            <article class="stat-card">
              <label>${title}</label>
              <strong>${number(value)}</strong>
              <small>По данным API</small>
            </article>
          `
        )
        .join("");

      lowTable.innerHTML = lowStockProducts.length
        ? lowStockProducts
            .slice(0, 8)
            .map(
              (product) => `
                <div class="dash-row">
                  <b>${esc(product.name)}</b>
                  <span>
                    ${number(product.quantity)} /
                    минимум ${number(product.minStock)}
                  </span>
                </div>
              `
            )
            .join("")
        : emptyState("Нет товаров с низким остатком");

      recentSupplies.innerHTML = supplies.length
        ? supplies
            .slice(-6)
            .reverse()
            .map(
              (supply) => `
                <div class="dash-row">
                  <b>
                    ${esc(supply.documentNumber || `Поставка #${supply.id}`)}
                  </b>
                  <span>${esc(supply.status || "—")}</span>
                </div>
              `
            )
            .join("")
        : emptyState("Поставок пока нет");
    } catch (error) {
      stats.innerHTML = emptyState(
        error.message || "Не удалось загрузить данные"
      );

      lowTable.innerHTML = "";
      recentSupplies.innerHTML = "";
    } finally {
      refreshButton.disabled = false;
    }
  };

  $("#dashRefresh", root).addEventListener("click", load);

  await load();
}
