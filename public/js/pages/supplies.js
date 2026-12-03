
import { api, unwrap } from "../core/api.js";
import {
  $,
  esc,
  money,
  date,
  statusPill,
} from "../core/utils.js";
import {
  modal,
  toast,
  emptyState,
} from "../components/ui.js";

export async function renderSupplies(root) {
  root.innerHTML = `
    <div class="page-heading">
      <div>
        <h1>Поставки</h1>
        <p>Создание, наполнение и проведение поставок</p>
      </div>

      <button class="btn primary" id="newSupply">
        ＋ Новая поставка
      </button>
    </div>

    <section class="panel">
      <div class="panel-toolbar">
        <h2>Реестр поставок</h2>

        <input
          class="control search"
          id="supplySearch"
          placeholder="Поиск документа"
        >
      </div>

      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>ДОКУМЕНТ</th>
              <th>ПОСТАВЩИК</th>
              <th>СОЗДАНА</th>
              <th>СТАТУС</th>
              <th>ПРИМЕЧАНИЕ</th>
              <th>ДЕЙСТВИЯ</th>
            </tr>
          </thead>

          <tbody id="supplyRows"></tbody>
        </table>
      </div>
    </section>
  `;

  let supplies = [];
  let suppliers = [];
  let products = [];

  async function load() {
    try {
      const [supplyData, supplierData, productData] =
        await Promise.all([
          api.get("/supplies"),
          api.get("/suppliers"),
          api.get("/products"),
        ]);

      supplies = unwrap(supplyData, "supplies");
      suppliers = unwrap(supplierData, "suppliers");
      products = unwrap(productData, "products");

      draw();
    } catch (error) {
      $("#supplyRows", root).innerHTML = `
        <tr>
          <td colspan="6">
            ${emptyState(error.message)}
          </td>
        </tr>
      `;

      toast(error.message, "error");
    }
  }

  function draw() {
    const query = $("#supplySearch", root)
      .value
      .toLowerCase()
      .trim();

    const list = supplies.filter((supply) =>
      String(
        supply.documentNumber || supply.id
      )
        .toLowerCase()
        .includes(query)
    );

    if (!list.length) {
      $("#supplyRows", root).innerHTML = `
        <tr>
          <td colspan="6">
            ${emptyState("Поставки не найдены")}
          </td>
        </tr>
      `;

      return;
    }

    $("#supplyRows", root).innerHTML = list
      .map((supply) => {
        const supplierName =
          supply.supplier?.name ||
          suppliers.find(
            (supplier) =>
              Number(supplier.id) ===
              Number(supply.supplierId)
          )?.name ||
          "—";

        const statusType =
          supply.status === "POSTED"
            ? "success"
            : supply.status === "CANCELLED"
              ? "neutral"
              : "warning";

        const actions = `
          <button
            class="btn small"
            data-items="${supply.id}"
          >
            Товары
          </button>

          ${
            supply.status === "DRAFT"
              ? `
                <button
                  class="btn small"
                  data-post="${supply.id}"
                >
                  Провести
                </button>

                <button
                  class="btn small"
                  data-cancel="${supply.id}"
                >
                  Отменить
                </button>
              `
              : ""
          }
        `;

        return `
          <tr>
            <td class="strong">
              ${esc(
                supply.documentNumber ||
                `Поставка #${supply.id}`
              )}
            </td>

            <td>${esc(supplierName)}</td>

            <td>${date(supply.createdAt)}</td>

            <td>
              ${statusPill(supply.status, statusType)}
            </td>

            <td>${esc(supply.note || "—")}</td>

            <td>
              <div class="row-buttons">
                ${actions}
              </div>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function newSupply() {
    const content = `
      <div class="form-grid">
        <label class="field">
          Номер документа

          <input
            name="documentNumber"
            required
            placeholder="SUP-2026-001"
          >
        </label>

        <label class="field">
          Поставщик

          <select name="supplierId" required>
            <option value="">Выбрать…</option>

            ${suppliers
              .filter((supplier) => supplier.isActive)
              .map(
                (supplier) => `
                  <option value="${supplier.id}">
                    ${esc(supplier.name)}
                  </option>
                `
              )
              .join("")}
          </select>
        </label>

        <label class="field full">
          Примечание

          <textarea name="note"></textarea>
        </label>
      </div>
    `;

    modal({
      title: "Новая поставка",
      subtitle: "Документ создается в статусе DRAFT",
      content,

      onSubmit: async (formData) => {
        const body = {
          documentNumber: String(
            formData.get("documentNumber")
          ).trim(),

          supplierId: Number(
            formData.get("supplierId")
          ),

          note: String(
            formData.get("note") || ""
          ).trim(),
        };

        try {
          await api.post("/supplies", body);

          toast("Поставка создана");

          await load();
        } catch (error) {
          toast(error.message, "error");
        }
      },
    });
  }

  function addItems(supplyId) {
    const content = `
      <div class="form-grid">
        <label class="field full">
          Товар

          <select name="productId" required>
            <option value="">Выбрать…</option>

            ${products
              .filter((product) => product.isActive)
              .map(
                (product) => `
                  <option value="${product.id}">
                    ${esc(product.name)}
                    · остаток ${product.quantity}
                  </option>
                `
              )
              .join("")}
          </select>
        </label>

        <label class="field">
          Количество

          <input
            name="quantity"
            type="number"
            min="1"
            step="1"
            required
          >
        </label>

        <label class="field">
          Закупочная цена, ₸

          <input
            name="purchasePrice"
            type="number"
            min="0.01"
            step="0.01"
            required
          >
        </label>
      </div>
    `;

    modal({
      title: `Товары поставки #${supplyId}`,
      subtitle: "Добавление позиции в черновик",
      content,
      submitText: "Добавить позицию",

      onSubmit: async (formData) => {
        const body = {
          productId: Number(
            formData.get("productId")
          ),

          quantity: Number(
            formData.get("quantity")
          ),

          purchasePrice: Number(
            formData.get("purchasePrice")
          ),
        };

        try {
          await api.post(
            `/supplies/${supplyId}/items`,
            body
          );

          toast("Позиция добавлена");

          await load();
        } catch (error) {
          toast(error.message, "error");
        }
      },
    });
  }

  async function showItems(supplyId) {
    try {
      const response = await api.get(
        `/supplies/${supplyId}`
      );

      const supply =
        response?.data || response;

      const items =
        supply.supplyItem ||
        supply.items ||
        [];

      const rows = items.length
        ? items
            .map(
              (item) => `
                <tr>
                  <td>
                    ${esc(
                      item.product?.name ||
                      `Товар #${item.productId}`
                    )}
                  </td>

                  <td>${item.quantity}</td>

                  <td>
                    ${money(item.purchasePrice)}
                  </td>
                </tr>
              `
            )
            .join("")
        : `
          <tr>
            <td colspan="3">
              ${emptyState("В поставке пока нет товаров")}
            </td>
          </tr>
        `;

      const content = `
        <div class="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Товар</th>
                <th>Кол-во</th>
                <th>Цена закупки</th>
              </tr>
            </thead>

            <tbody>
              ${rows}
            </tbody>
          </table>
        </div>

        ${
          supply.status === "DRAFT"
            ? `
              <button
                type="button"
                class="btn"
                id="addSupplyItem"
              >
                ＋ Добавить товар
              </button>
            `
            : ""
        }
      `;

      modal({
        title: `Состав поставки #${supply.id}`,
        subtitle: `
          Документ ${supply.documentNumber}
          · ${supply.status}
        `,
        content,
        submitText: "Закрыть",
        onSubmit: async () => {},
      });

      const addButton = document.querySelector(
        "#addSupplyItem"
      );

      if (addButton) {
        addButton.onclick = () => {
          const modalRoot = document.querySelector(
            "#modal-root"
          );

          if (modalRoot) {
            modalRoot.innerHTML = "";
          }

          addItems(supply.id);
        };
      }
    } catch (error) {
      toast(error.message, "error");
    }
  }

  $("#newSupply", root).onclick = newSupply;

  $("#supplySearch", root).oninput = draw;

  $("#supplyRows", root).onclick = async (event) => {
    const itemsButton =
      event.target.closest("[data-items]");

    const postButton =
      event.target.closest("[data-post]");

    const cancelButton =
      event.target.closest("[data-cancel]");

    try {
      if (itemsButton) {
        await showItems(itemsButton.dataset.items);
        return;
      }

      if (postButton) {
        const confirmed = confirm(
          "Провести поставку? Остатки товаров будут увеличены."
        );

        if (!confirmed) return;

        await api.patch(
          `/supplies/${postButton.dataset.post}/post`
        );

        toast("Поставка проведена");

        await load();
        return;
      }

      if (cancelButton) {
        const confirmed = confirm(
          "Отменить черновик поставки?"
        );

        if (!confirmed) return;

        await api.patch(
          `/supplies/${cancelButton.dataset.cancel}/cancel`
        );

        toast("Поставка отменена");

        await load();
      }
    } catch (error) {
      toast(error.message, "error");
    }
  };

  await load();
}
