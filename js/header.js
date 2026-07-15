const header = document.querySelector(".header");
const menu = document.querySelector(".header__ul");
const searchBox = document.querySelector(".header__search");
const searchInput = document.querySelector(".header__search__input");
const searchBtn = document.querySelector(".header__item__search");
const langItems = document.querySelectorAll(".dropdown-item");
const langBtn = document.querySelector(".lang-btn");

// input active
searchBtn.addEventListener("click", function () {

    header.classList.add("active");

    searchInput.focus();

});
// input no active
document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        header.classList.remove("active");

        searchInput.value = "";

    }

})

document.addEventListener("click", function (e) {

    if (
        !searchBox.contains(e.target) &&
        !searchBtn.contains(e.target)
    ) {

        header.classList.remove("active");

    }

});


// language
langItems.forEach(function(item){

    item.addEventListener("click",function(e){

        e.preventDefault();

        langBtn.textContent = this.textContent;

    });

});