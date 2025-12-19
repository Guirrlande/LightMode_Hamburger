let buttonElement = document.getElementById(`lightmode`) //je link ma variable a mon bouton html
let light = document.body
buttonElement.addEventListener("click", function () { //je togle on off loption darkmode de mon css
    this.classList.toggle('light')
})

let hamburger = document.getElementById("burger") //j'identifie mon burger

hamburger.addEventListener("click", () => { //normalement cest pour on off le burger
  if (menu.style.display = "block") {
    menu.style.display = "none"
  } else {
    menu.style.display = "block"
  }
})