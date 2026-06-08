document.body.style.margin = "0";
document.body.style.padding = "0";
document.body.style.background = "#F3E7D1";
document.body.style.fontFamily = "Poppins, Arial";

const style = document.createElement("style");

style.innerHTML = `
*{
  box-sizing:border-box;
}
`;

document.head.appendChild(style);