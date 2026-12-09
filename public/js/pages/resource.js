import { api, unwrap } from "../core/api.js";
import { esc, date, statusPill } from "../core/utils.js";
import { modal, toast, emptyState } from "../components/ui.js";

const $ = (selector, root = document) =>
    root.querySelector(selector);

const specs = {
    categories: {
        title: "Категории",
        subtitle: "Группировка складской номенклатуры",
        endpoint: "/categories",
        key: "categories",
        columns: [
            ["name", "Название"],
            ["description", "Описание"],
            ["isActive", "Статус"],
        ],
        fields: [
            ["name", "Название", "text", "required"],
            ["description", "Описание", "textarea"],
        ],
    },

    suppliers: {
        title: "Поставщики",
        subtitle: "Контрагенты и контакты",
        endpoint: "/suppliers",
        key: "suppliers",
        columns: [
            ["name", "Поставщик"],
            ["contactPerson", "Контакт"],
            ["phone", "Телефон"],
            ["email", "Email"],
            ["address", "Адрес"],
            ["isActive", "Статус"],
        ],
        fields: [
            ["name", "Название", "text", "required"],
            ["contactPerson", "Контактное лицо", "text", "required"],
            ["phone", "Телефон", "text", "required"],
            ["email", "Email", "email", "required"],
            ["address", "Адрес", "text", "required"],
        ],
    },

    movements: {
        title: "Движения склада",
        subtitle: "История изменения складских остатков",
        endpoint: "/movements",
        key: "movements",
        columns: [
            ["id", "ID"],
            ["product.name", "Товар"],
            ["movementType", "Тип"],
            ["direction", "Направление"],
            ["quantity", "Количество"],
            ["createdAt", "Дата"],
        ],
        fields: [],
    },

    users: {
        title: "Пользователи",
        subtitle: "Учетные записи и роли системы",
        endpoint: "/users",
        key: "users",
        columns: [
            ["id", "ID"],
            ["name", "Имя"],
            ["email", "Email"],
            ["role", "Роль"],
            ["isActive", "Статус"],
        ],
        fields: [
            ["name", "Имя", "text", "required"],
            ["email", "Email", "email", "required"],
            ["password", "Пароль", "password", "required"],
            ["role", "Роль", "select", "required"],
        ],
    },
};

function valueAt(object, path) {
    return path.split(".").reduce(
        (value, key) => value?.[key],
        object
    );
}

export async function renderResource(root, key) {
    const spec = specs[key];

    if (!spec) {
        root.innerHTML = emptyState("Раздел не найден");
        return;
    }

    const supportsArchive = [
        "users",
        "categories",
        "suppliers",
    ].includes(key);

    let isArchived = false;
    let data = [];

    root.innerHTML = `
        <div class="page-heading">
            <div>
                <h1>${spec.title}</h1>
                <p>${spec.subtitle}</p>
            </div>

            ${
                supportsArchive
                    ? `
                        <div class="page-toolbar">
                            <button class="btn" id="showActive">
                                Активные
                            </button>

                            <button class="btn" id="showArchive">
                                Архив
                            </button>
                        </div>
                    `
                    : ""
            }

            ${
                spec.fields.length
                    ? `
                        <button class="btn primary" id="resourceAdd">
                            ＋ Добавить
                        </button>
                    `
                    : ""
            }
        </div>

        <section class="panel">
            <div class="panel-toolbar">
                <h2>${spec.title}</h2>

                <input
                    class="control search"
                    id="resourceSearch"
                    placeholder="Поиск…"
                >
            </div>

            <div class="table-scroll">
                <table>
                    <thead>
                        <tr>
                            ${spec.columns
                                .map(
                                    (column) =>
                                        `<th>${column[1]}</th>`
                                )
                                .join("")}

                            ${
                                spec.fields.length
                                    ? "<th>ДЕЙСТВИЯ</th>"
                                    : ""
                            }
                        </tr>
                    </thead>

                    <tbody id="resourceRows"></tbody>
                </table>
            </div>
        </section>
    `;

    async function load() {
        try {
            let endpoint = spec.endpoint;

            if (isArchived) {
                if (key === "users") {
                    endpoint = "/users/archive";
                } else if (key === "categories") {
                    endpoint = "/categories/archived";
                } else if (key === "suppliers") {
                    endpoint = "/suppliers/archive";
                }
            }

            const response = await api.get(endpoint);

            data = unwrap(response, spec.key);

            draw();
        } catch (error) {
            const rows = $("#resourceRows", root);

            if (rows) {
                rows.innerHTML = `
                    <tr>
                        <td colspan="${spec.columns.length + 1}">
                            ${emptyState(error.message)}
                        </td>
                    </tr>
                `;
            }

            toast(error.message, "error");
        }
    }

    function draw() {
        const search = $("#resourceSearch", root);
        const rows = $("#resourceRows", root);

        if (!search || !rows) return;

        const query = search.value.toLowerCase();

        const filtered = data.filter((item) =>
            spec.columns.some((column) =>
                String(valueAt(item, column[0]) ?? "")
                    .toLowerCase()
                    .includes(query)
            )
        );

        if (!filtered.length) {
            rows.innerHTML = `
                <tr>
                    <td colspan="${spec.columns.length + 1}">
                        ${emptyState()}
                    </td>
                </tr>
            `;

            return;
        }

        rows.innerHTML = filtered
            .map((item) => {
                const cells = spec.columns
                    .map((column) => {
                        const value = valueAt(item, column[0]);

                        if (column[0] === "isActive") {
                            return `
                                <td>
                                    ${
                                        value
                                            ? statusPill("Активен", "success")
                                            : statusPill("Архив", "neutral")
                                    }
                                </td>
                            `;
                        }

                        if (column[0].includes("At")) {
                            return `
                                <td>${esc(date(value))}</td>
                            `;
                        }

                        return `
                            <td>${esc(value ?? "—")}</td>
                        `;
                    })
                    .join("");

                let actions = "";

                if (spec.fields.length) {
                    if (supportsArchive && isArchived) {
                        actions = `
                            <td>
                                <button
                                    class="btn"
                                    data-restore="${item.id}"
                                >
                                    Восстановить
                                </button>
                            </td>
                        `;
                    } else if (supportsArchive) {
                        actions = `
                            <td>
                                <button
                                    class="icon-btn"
                                    data-edit="${item.id}"
                                    title="Редактировать"
                                >
                                    ✎
                                </button>

                                <button
                                    class="btn"
                                    data-archive="${item.id}"
                                >
                                    В архив
                                </button>
                            </td>
                        `;
                    } else {
                        actions = `
                            <td>
                                <button
                                    class="icon-btn"
                                    data-edit="${item.id}"
                                    title="Редактировать"
                                >
                                    ✎
                                </button>
                            </td>
                        `;
                    }
                }

                return `
                    <tr>
                        ${cells}
                        ${actions}
                    </tr>
                `;
            })
            .join("");
    }

    function open(item = null) {
        const content = `
            <div class="form-grid">
                ${spec.fields
                    .map(([name, label, type, attrs]) => {
                        const value = item?.[name] ?? "";

                        if (type === "textarea") {
                            return `
                                <label class="field full">
                                    ${label}
                                    <textarea name="${name}">${esc(value)}</textarea>
                                </label>
                            `;
                        }

                        if (type === "select") {
                            return `
                                <label class="field">
                                    ${label}
                                    <select name="${name}">
                                        <option value="ADMIN">ADMIN</option>
                                        <option value="USER">USER</option>
                                    </select>
                                </label>
                            `;
                        }

                        const required =
                            attrs === "required" &&
                            !(item && name === "password");

                        return `
                            <label class="field">
                                ${label}

                                <input
                                    name="${name}"
                                    type="${type}"
                                    value="${esc(value)}"
                                    ${required ? "required" : ""}
                                >
                            </label>
                        `;
                    })
                    .join("")}
            </div>
        `;

        modal({
            title: item ? "Редактировать" : "Добавить",
            content,

            onSubmit: async (formData) => {
                const body = {};

                spec.fields.forEach(([name]) => {
                    const value = formData.get(name);

                    if (name === "password" && !value) {
                        return;
                    }

                    body[name] = value;
                });

                try {
                    if (item) {
                        await api.patch(
                            `${spec.endpoint}/${item.id}`,
                            body
                        );
                    } else {
                        await api.post(spec.endpoint, body);
                    }

                    toast("Сохранено");

                    await load();
                } catch (error) {
                    toast(error.message, "error");
                }
            },
        });

        if (item?.role) {
            const roleSelect = document.querySelector(
                '.modal select[name="role"]'
            );

            if (roleSelect) {
                roleSelect.value = item.role;
            }
        }
    }

    const addButton = $("#resourceAdd", root);

    if (addButton) {
        addButton.onclick = () => open();
    }

    $("#resourceSearch", root).oninput = draw;

    $("#resourceRows", root).onclick = async (event) => {
        const editButton = event.target.closest("[data-edit]");
        const archiveButton = event.target.closest("[data-archive]");
        const restoreButton = event.target.closest("[data-restore]");

        if (editButton) {
            const item = data.find(
                (record) =>
                    Number(record.id) === Number(editButton.dataset.edit)
            );

            if (item) {
                open(item);
            }

            return;
        }

        if (archiveButton) {
            try {
                if (key === "users") {
                    await api.patch(
                        `/users/${archiveButton.dataset.archive}/archive`
                    );
                } else {
                    await api.delete(
                        `${spec.endpoint}/${archiveButton.dataset.archive}`
                    );
                }

                toast("Запись перемещена в архив");

                await load();
            } catch (error) {
                toast(error.message, "error");
            }

            return;
        }

        if (restoreButton) {
            try {
                if (key === "users") {
                    await api.patch(
                        `/users/restore/${restoreButton.dataset.restore}`
                    );
                } else {
                    await api.patch(
                        `${spec.endpoint}/restore/${restoreButton.dataset.restore}`
                    );
                }

                toast("Запись восстановлена");

                await load();
            } catch (error) {
                toast(error.message, "error");
            }
        }
    };

    if (supportsArchive) {
        $("#showActive", root).onclick = async () => {
            isArchived = false;
            await load();
        };

        $("#showArchive", root).onclick = async () => {
            isArchived = true;
            await load();
        };
    }

    await load();
}