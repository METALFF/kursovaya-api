
import { api, unwrap } from "../core/api.js";
import {
  $,
  esc,
  money,
  number,
  statusPill,
} from "../core/utils.js";
import {
  modal,
  toast,
  emptyState,
} from "../components/ui.js";

let products = [];
let categories = [];
let page = 1;
let archived = false;

const size = 10;

export async function renderProducts(root) {
  root.innerHTML = `
    <div class="page-heading">
      <div>
        <h1>Все товары</h1>
        <p>Управление номенклатурой и складскими остатками</p>
      </div>

      <button class="btn primary" id="addProduct">
        ＋ Новый товар
      </button>
    </div>

    <div class="stats-grid" id="productStats"></div>

    <section class="panel">
      <div class="panel-toolbar">
        <div>
          <h2>Каталог товаров</h2>
          <small id="productCount">Загрузка…</small>
        </div>

        <div class="control-row">
          <input
            class="control search"
            id="productSearch"
            placeholder="⌕ Поиск товара или SKU"
          >

          <select class="control" id="productCategory">
            <option value="">Все категории</option>
          </select>

          <select class="control" id="productSort">
            <option value="name">По названию</option>
            <option value="priceAsc">Цена ↑</option>
            <option value="priceDesc">Цена ↓</option>
            <option value="stockAsc">Остаток ↑</option>
          </select>

          <button class="btn" id="toggleArchive">
            Архив
          </button>
        </div>
      </div>

      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>ТОВАР</th>
              <th>SKU</th>
              <th>КАТЕГОРИЯ</th>
              <th>ЦЕНА</th>
              <th>ОСТАТОК</th>
              <th>МИН.</th>
              <th>СТАТУС</th>
              <th>ДЕЙСТВИЯ</th>
            </tr>
          </thead>

          <tbody id="productRows"></tbody>
        </table>
      </div>

      <footer class="table-footer">
        <span id="productPagination"></span>

        <div>
          <button class="btn small" id="productPrev">
            ← Назад
          </button>

          <span id="productPage"></span>

          <button class="btn small" id="productNext">
            Вперёд →
          </button>
        </div>
      </footer>
    </section>
  `;

  async function load() {
    try {
      const [productData, categoryData] =
        await Promise.all([
          api.get(archived ? "/products/archive" : "/products"),
          api.get("/categories"),
        ]);

      products = unwrap(productData, "products");
      categories = unwrap(categoryData, "categories");

      const options = categories
        .map(
          (category) => `
            <option value="${category.id}">
              ${esc(category.name)}
            </option>
          `
        )
        .join("");

      $("#productCategory", root).innerHTML = `
        <option value="">Все категории</option>
        ${options}
      `;

      stats();  
      draw();
    } catch (error) {
      $("#productRows", root).innerHTML = `
        <tr>
          <td colspan="8">
            ${emptyState(error.message)}
          </td>
        </tr>
      `;

      toast(error.message, "error");
    }
  }

  function stats() {
    const active = products.filter(
      (product) => product.isActive
    );

    const inactive = products.filter(
      (product) => !product.isActive
    );

    const low = active.filter(
      (product) =>
        Number(product.quantity) <=
        Number(product.minStock)
    );

    const totalQuantity = active.reduce(
      (sum, product) =>
        sum + (Number(product.quantity) || 0),
      0
    );

    const cards = [
      ["Активные товары", active.length, "В каталоге"],
      ["Всего единиц", totalQuantity, "Суммарный остаток"],
      ["Низкий остаток", low.length, "Требуют пополнения"],
      ["Архив", inactive.length, "Неактивные позиции"],
    ];

    $("#productStats", root).innerHTML = cards
      .map(
        ([label, value, description]) => `
          <article class="stat-card">
            <label>${label}</label>
            <strong>${number(value)}</strong>
            <small>${description}</small>
          </article>
        `
      )
      .join("");
  }

  function draw() {
    const query = $("#productSearch", root)
      .value
      .toLowerCase()
      .trim();

    let list = products.filter((product) => {
      const matchesStatus =
        Boolean(product.isActive) === !archived;

      const searchable = `
        ${product.name}
        ${product.sku || ""}
        ${product.category?.name || ""}
      `.toLowerCase();

      return (
        matchesStatus &&
        searchable.includes(query)
      );
    });

    const categoryId =
      $("#productCategory", root).value;

    if (categoryId) {
      list = list.filter(
        (product) =>
          String(product.categoryId) === categoryId
      );
    }

    const sort = $("#productSort", root).value;

    if (sort === "priceAsc") {
      list.sort(
        (a, b) => Number(a.price) - Number(b.price)
      );
    }

    if (sort === "priceDesc") {
      list.sort(
        (a, b) => Number(b.price) - Number(a.price)
      );
    }

    if (sort === "stockAsc") {
      list.sort(
        (a, b) =>
          Number(a.quantity) - Number(b.quantity)
      );
    }

    if (sort === "name") {
      list.sort((a, b) =>
        String(a.name).localeCompare(
          String(b.name),
          "ru"
        )
      );
    }

    const pages = Math.max(
      1,
      Math.ceil(list.length / size)
    );

    page = Math.min(page, pages);

    const from = (page - 1) * size;
    const shown = list.slice(from, from + size);

    $("#productCount", root).textContent =
      `${list.length} позиций`;

    $("#productPagination", root).textContent =
      list.length
        ? `Показано ${from + 1}–${Math.min(
            from + size,
            list.length
          )} из ${list.length}`
        : "Нет товаров";

    $("#productPage", root).textContent =
      `${page}/${pages}`;

    $("#productPrev", root).disabled =
      page === 1;

    $("#productNext", root).disabled =
      page === pages;

    const rows = shown.map((product) => {
      const low =
        Number(product.quantity) <=
        Number(product.minStock);

      const categoryName =
        product.category?.name ||
        categories.find(
          (category) =>
            Number(category.id) ===
            Number(product.categoryId)
        )?.name ||
        "—";

      const productStatus = !product.isActive
        ? statusPill("Архив", "neutral")
        : low
          ? statusPill("Низкий остаток", "warning")
          : statusPill("Активен", "success");

      return `
        <tr>
          <td>
            <div class="product-cell">
              <div class="product-thumb">▧</div>

              <div>
                <b>${esc(product.name)}</b>
                <small>
                  ${esc(
                    product.description ||
                    "Складская позиция"
                  )}
                </small>
              </div>
            </div>
          </td>

          <td>${esc(product.sku || "—")}</td>

          <td>${esc(categoryName)}</td>

          <td class="strong">
            ${money(product.price)}
          </td>

          <td class="${
            low && product.isActive
              ? "warning-text"
              : ""
          }">
            ${number(product.quantity)} шт.
          </td>

          <td>${number(product.minStock)}</td>

          <td>${productStatus}</td>

          <td>
            <div class="row-buttons">
              <button
                class="icon-btn"
                data-edit="${product.id}"
                title="Изменить"
              >
                ✎
              </button>

              <button
                class="icon-btn"
                data-archive="${product.id}"
                title="Архив / восстановить"
              >
                ${product.isActive ? "⌑" : "↶"}
              </button>
            </div>
          </td>
        </tr>
      `;
    });

    $("#productRows", root).innerHTML =
      rows.length
        ? rows.join("")
        : `
          <tr>
            <td colspan="8">
              ${emptyState("Товары не найдены")}
            </td>
          </tr>
        `;
  }

  function field(label, name, value, attributes = "") {
    return `
      <label class="field">
        ${label}

        <input
          name="${name}"
          value="${esc(value)}"
          ${attributes}
        >
      </label>
    `;
  }

  function openForm(product = null) {
    const content = `
      <div class="form-grid">
        ${field(
          "Название",
          "name",
          product?.name || "",
          'type="text" required'
        )}

        ${field(
          "SKU / артикул",
          "sku",
          product?.sku || "",
          'type="text" required'
        )}

        ${field(
          "Цена, ₸",
          "price",
          product?.price ?? "",
          'type="number" min="0.01" step="0.01" required'
        )}

        ${field(
          "Количество",
          "quantity",
          product?.quantity ?? 0,
          'type="number" min="0" required'
        )}

        ${field(
          "Минимальный остаток",
          "minStock",
          product?.minStock ?? 0,
          'type="number" min="0" required'
        )}

        <label class="field">
          Категория

          <select name="categoryId" required>
            <option value="">Выберите…</option>

            ${categories
              .map(
                (category) => `
                  <option
                    value="${category.id}"
                    ${
                      Number(product?.categoryId) ===
                      Number(category.id)
                        ? "selected"
                        : ""
                    }
                  >
                    ${esc(category.name)}
                  </option>
                `
              )
              .join("")}
          </select>
        </label>

        <label class="field full">
          Описание

          <textarea name="description" rows="3">${esc(
            product?.description || ""
          )}</textarea>
        </label>
      </div>
    `;

    modal({
      title: product
        ? "Редактировать товар"
        : "Новый товар",

      subtitle: "Данные складской позиции",

      content,

      onSubmit: async (formData) => {
        const body = {
          name: String(formData.get("name")).trim(),
          sku: String(formData.get("sku")).trim(),
          price: Number(formData.get("price")),
          quantity: Number(formData.get("quantity")),
          minStock: Number(formData.get("minStock")),
          categoryId: Number(formData.get("categoryId")),
          description: String(
            formData.get("description") || ""
          ).trim(),
        };

        try {
          if (product) {
            await api.patch(
              `/products/${product.id}`,
              body
            );
          } else {
            await api.post("/products", body);
          }

          toast(
            product
              ? "Товар обновлён"
              : "Товар создан"
          );

          await load();
        } catch (error) {
          toast(error.message, "error");
        }
      },
    });
  }

  $("#addProduct", root).onclick = () => openForm();

  $("#productSearch", root).oninput = () => {
    page = 1;
    draw();
  };

  $("#productCategory", root).onchange = () => {
    page = 1;
    draw();
  };

  $("#productSort", root).onchange = draw;

  $("#toggleArchive", root).onclick = async () => {
    archived = !archived;
    page = 1;

    $("#toggleArchive", root).textContent =
      archived ? "Активные" : "Архив";

    await load();
  };

  $("#productPrev", root).onclick = () => {
    page--;
    draw();
  };

  $("#productNext", root).onclick = () => {
    page++;
    draw();
  };

  $("#productRows", root).onclick = async (event) => {
    const editButton =
      event.target.closest("[data-edit]");

    const archiveButton =
      event.target.closest("[data-archive]");

    if (editButton) {
      const product = products.find(
        (item) =>
          Number(item.id) ===
          Number(editButton.dataset.edit)
      );

      if (product) {
        openForm(product);
      }
    }

    if (archiveButton) {
      const product = products.find(
        (item) =>
          Number(item.id) ===
          Number(archiveButton.dataset.archive)
      );

      if (!product) return;

      try {
        const path = product.isActive
          ? `/products/${product.id}/archive`
          : `/products/restore/${product.id}`;

        await api.patch(path);

        toast(
          product.isActive
            ? "Товар архивирован"
            : "Товар восстановлен"
        );

        await load();
      } catch (error) {
        toast(error.message, "error");
      }
    }
  };

  await load();
}
