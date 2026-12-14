const content = document.querySelector("#content");

export const home = () => {
  const heading = document.createElement("h1");
  heading.textContent = "Welcome to GluteNO";
  content.append(heading);

  const para = document.createElement("p");
  para.textContent =
    "The only place in town where you can order gluten-free pizza! Made with fresh ingredients and no added aditives. With or without gluten - the taste is the same.";
  content.append(para);

  const cta = document.createElement("p");
  cta.textContent = "Visit us and taste for yourself!";
  content.append(cta);
};
