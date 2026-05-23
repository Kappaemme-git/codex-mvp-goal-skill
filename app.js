const sampleMenu = [
  {
    name: "Starters",
    items: [
      {
        name: "Burrata & Citrus",
        description: "Creamy burrata, blood orange, toasted pistachio, basil oil",
        price: "14",
      },
      {
        name: "Charred Carrots",
        description: "Whipped ricotta, chili honey, herb crumb",
        price: "11",
      },
    ],
  },
  {
    name: "Mains",
    items: [
      {
        name: "Saffron Risotto",
        description: "Aged parmesan, roasted squash, gremolata",
        price: "24",
      },
      {
        name: "Market Fish",
        description: "Lemon caper butter, fennel salad, crispy potatoes",
        price: "31",
      },
    ],
  },
  {
    name: "Desserts",
    items: [
      {
        name: "Olive Oil Cake",
        description: "Vanilla cream, seasonal berries, sea salt",
        price: "10",
      },
    ],
  },
];

const fields = {
  restaurant: document.querySelector("#restaurant-name"),
  subtitle: document.querySelector("#menu-subtitle"),
  currency: document.querySelector("#currency"),
  footer: document.querySelector("#footer-note"),
  categoryList: document.querySelector("#category-list"),
  previewRestaurant: document.querySelector("#preview-restaurant"),
  previewSubtitle: document.querySelector("#preview-subtitle"),
  previewCategories: document.querySelector("#preview-categories"),
  previewFooter: document.querySelector("#preview-footer"),
};

const categoryTemplate = document.querySelector("#category-template");
const itemTemplate = document.querySelector("#item-template");

function createItem(item = { name: "", description: "", price: "" }) {
  const node = itemTemplate.content.firstElementChild.cloneNode(true);
  node.querySelector(".item-name").value = item.name;
  node.querySelector(".item-description").value = item.description;
  node.querySelector(".item-price").value = item.price;
  node.querySelector(".remove-item").addEventListener("click", () => {
    node.remove();
    renderPreview();
  });
  node.addEventListener("input", renderPreview);
  return node;
}

function createCategory(category = { name: "New category", items: [] }) {
  const node = categoryTemplate.content.firstElementChild.cloneNode(true);
  const itemList = node.querySelector(".items");
  node.querySelector(".category-name").value = category.name;
  node.querySelector(".category-name").addEventListener("input", renderPreview);
  node.querySelector(".remove-category").addEventListener("click", () => {
    node.remove();
    renderPreview();
  });
  node.querySelector(".add-item").addEventListener("click", () => {
    itemList.append(createItem({ name: "New dish", description: "", price: "" }));
    renderPreview();
  });

  const items = category.items.length
    ? category.items
    : [{ name: "New dish", description: "", price: "" }];
  items.forEach((item) => itemList.append(createItem(item)));
  return node;
}

function getMenuData() {
  const categories = [...fields.categoryList.querySelectorAll(".category-editor")]
    .map((categoryNode) => ({
      name: categoryNode.querySelector(".category-name").value.trim(),
      items: [...categoryNode.querySelectorAll(".item-editor")]
        .map((itemNode) => ({
          name: itemNode.querySelector(".item-name").value.trim(),
          description: itemNode.querySelector(".item-description").value.trim(),
          price: itemNode.querySelector(".item-price").value.trim(),
        }))
        .filter((item) => item.name || item.description || item.price),
    }))
    .filter((category) => category.name || category.items.length);

  return {
    restaurant: fields.restaurant.value.trim() || "Untitled Restaurant",
    subtitle: fields.subtitle.value.trim(),
    currency: fields.currency.value.trim() || "$",
    footer: fields.footer.value.trim(),
    categories,
  };
}

function formatPrice(currency, value) {
  if (!value) return "";
  const amount = Number(value);
  if (Number.isNaN(amount)) return `${currency}${value}`;
  return `${currency}${amount.toFixed(2)}`;
}

function renderPreview() {
  const menu = getMenuData();
  fields.previewRestaurant.textContent = menu.restaurant;
  fields.previewSubtitle.textContent = menu.subtitle;
  fields.previewFooter.textContent = menu.footer;
  fields.previewCategories.replaceChildren();

  menu.categories.forEach((category) => {
    const section = document.createElement("section");
    section.className = "preview-category";

    const heading = document.createElement("h3");
    heading.textContent = category.name || "Menu";
    section.append(heading);

    category.items.forEach((item) => {
      const row = document.createElement("div");
      row.className = "preview-item";

      const name = document.createElement("strong");
      name.textContent = item.name || "Untitled dish";

      const price = document.createElement("span");
      price.className = "preview-price";
      price.textContent = formatPrice(menu.currency, item.price);

      const description = document.createElement("p");
      description.textContent = item.description;

      row.append(name, price);
      if (item.description) row.append(description);
      section.append(row);
    });

    fields.previewCategories.append(section);
  });
}

function loadSampleMenu() {
  fields.categoryList.replaceChildren();
  sampleMenu.forEach((category) => fields.categoryList.append(createCategory(category)));
  renderPreview();
}

document.querySelector("#add-category").addEventListener("click", () => {
  fields.categoryList.append(createCategory());
  renderPreview();
});

document.querySelector("#reset-sample").addEventListener("click", loadSampleMenu);
document.querySelector("#print-menu").addEventListener("click", () => window.print());
document.querySelector("#menu-form").addEventListener("input", renderPreview);

loadSampleMenu();
