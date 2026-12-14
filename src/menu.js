const content = document.querySelector("#content");

export const menu = () => {
  const heading = document.createElement("h1");
  heading.textContent = "Menu";
  content.append(heading);

  const container = document.createElement("ul");
  container.classList.add("menu-container");
  content.append(container);

  const item1 = document.createElement("li");
  container.append(item1);
  const heading1 = document.createElement("h2");
  heading1.textContent = "Pizza Margherita";
  const description1 = document.createElement("p");
  description1.textContent = "Gluten-free dough, tomato sauce, mozzarella";
  const price1 = document.createElement("p");
  price1.textContent = "Price: $9";
  item1.append(heading1, description1, price1);

  const item2 = document.createElement("li");
  container.append(item2);
  const heading2 = document.createElement("h2");
  heading2.textContent = "Pizza Funghi";
  const description2 = document.createElement("p");
  description2.textContent =
    "Gluten-free dough, tomato sauce, mozzarella, mushrooms";
  const price2 = document.createElement("p");
  price2.textContent = "Price: $11";
  item2.append(heading2, description2, price2);

  const item3 = document.createElement("li");
  container.append(item3);
  const heading3 = document.createElement("h2");
  heading3.textContent = "Pizza Pepperoni";
  const description3 = document.createElement("p");
  description3.textContent =
    "Gluten-free dough, tomato sauce, mozzarella, pepperoni";
  const price3 = document.createElement("p");
  price3.textContent = "Price: $14";
  item3.append(heading3, description3, price3);
};
