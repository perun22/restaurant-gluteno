const content = document.querySelector("#content");

export const about = () => {
  const heading = document.createElement("h1");

  heading.textContent = "About us";
  content.append(heading);

  const para = document.createElement("p");
  para.textContent =
    "GluteNo is a small family business, created with the idea to provide gluten-free products to people with gluten intolerance. Our main goal is to offer healthy, fresh, home-made gluten-free pizzas that taste the same as any regular pizza, but have numerous benefits. We use high quality ingredients and all our products are produced in a safe gluten-free enviroment.";
  content.append(para);
};
