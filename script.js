
const exploreButton = document.querySelector(".main-button");

exploreButton.addEventListener("click", function() {
  document.querySelector("#news").scrollIntoView({
    behavior: "smooth"
  });
});

console.log("GGT Media Hub is running!");
