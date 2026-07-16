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



// ==========================
// Tillar
// ==========================

const translations = {
    uz: {
        language: "O'zbekcha",

        uzbekiston: "O'zbekiston",
        jahon: "Jahon",
        iqtisodiyot: "Iqtisodiyot",
        jamiyat: "Jamiyat",
        sport: "Sport",
        texnologiya: "Texnologiya",
        light: "Kun.uz light",
        audio: "Audio xabar",

        search: "Qidirish",
        regions: "Hududlar",

        tashkent: "Toshkent",
        karakalpakstan: "Qoraqalpog‘iston",
        andijan: "Andijon",
        fergana: "Farg‘ona",
        namangan: "Namangan",
        samarkand: "Samarqand",
        bukhara: "Buxoro",
        khorezm: "Xorazm",
        surkhandarya: "Surxondaryo",
        kashkadarya: "Qashqadaryo",
        jizzakh: "Jizzax",
        syrdarya: "Sirdaryo",
        tashkent_region: "Toshkent vil.",
        navoiy: "Navoiy",

        hero_title: "Mendan nima qolar, ikki misra she’r. Ikki sandiq kitob bir uyum tuproq...."
    },

    oz: {
        language: "Ўзбекча",

        uzbekiston: "Ўзбекистон",
        jahon: "Жаҳон",
        iqtisodiyot: "Иқтисодиёт",
        jamiyat: "Жамият",
        sport: "Спорт",
        texnologiya: "Технология",
        light: "Kun.uz light",
        audio: "Аудио хабар",

        search: "Қидириш",
        regions: "Ҳудудлар",

        tashkent: "Тошкент",
        karakalpakstan: "Қорақалпоғистон",
        andijan: "Андижон",
        fergana: "Фарғона",
        namangan: "Наманган",
        samarkand: "Самарқанд",
        bukhara: "Бухоро",
        khorezm: "Хоразм",
        surkhandarya: "Сурхондарё",
        kashkadarya: "Қашқадарё",
        jizzakh: "Жиззах",
        syrdarya: "Сирдарё",
        tashkent_region: "Тошкент вил.",
        navoiy: "Навоий",

        hero_title: "Мендан нима қолар, икки мисра шеър. Икки сандиқ китоб бир уюм тупроқ...."
    },

    ru: {
        language: "Русский",

        uzbekiston: "Узбекистан",
        jahon: "Мир",
        iqtisodiyot: "Экономика",
        jamiyat: "Общество",
        sport: "Спорт",
        texnologiya: "Технологии",
        light: "Kun.uz light",
        audio: "Аудионовости",

        search: "Поиск",
        regions: "Регионы",

        tashkent: "Ташкент",
        karakalpakstan: "Каракалпакстан",
        andijan: "Андижан",
        fergana: "Фергана",
        namangan: "Наманган",
        samarkand: "Самарканд",
        bukhara: "Бухара",
        khorezm: "Хорезм",
        surkhandarya: "Сурхандарья",
        kashkadarya: "Кашкадарья",
        jizzakh: "Джизак",
        syrdarya: "Сырдарья",
        tashkent_region: "Ташкентская обл.",
        navoiy: "Навои",

        hero_title: "Что останется после меня, две строки стихов. Два сундука книг и горсть земли...."
    },

    en: {
        language: "English",

        uzbekiston: "Uzbekistan",
        jahon: "World",
        iqtisodiyot: "Economy",
        jamiyat: "Society",
        sport: "Sports",
        texnologiya: "Technology",
        light: "Kun.uz Light",
        audio: "Audio News",

        search: "Search",
        regions: "Regions",

        tashkent: "Tashkent",
        karakalpakstan: "Karakalpakstan",
        andijan: "Andijan",
        fergana: "Fergana",
        namangan: "Namangan",
        samarkand: "Samarkand",
        bukhara: "Bukhara",
        khorezm: "Khorezm",
        surkhandarya: "Surkhandarya",
        kashkadarya: "Kashkadarya",
        jizzakh: "Jizzakh",
        syrdarya: "Syrdarya",
        tashkent_region: "Tashkent Region",
        navoiy: "Navoi",

        hero_title: "What will remain of me, two lines of poetry. Two chests of books and a heap of soil...."
    }
};

// ==========================
// Til almashtirish
// ==========================

function changeLanguage(lang) {
    const data = translations[lang];
    if (!data) return;

    // data-key matnlar
    document.querySelectorAll("[data-key]").forEach(item => {
        const key = item.dataset.key;
        if (data[key] !== undefined) {
            item.textContent = data[key];
        }
    });

    // placeholder
    document.querySelectorAll("[data-key-placeholder]").forEach(item => {
        const key = item.dataset.keyPlaceholder;
        if (data[key] !== undefined) {
            item.placeholder = data[key];
        }
    });

    // alt text
    document.querySelectorAll("[data-key-alt]").forEach(item => {
        const key = item.dataset.keyAlt;
        if (data[key] !== undefined) {
            item.alt = data[key];
        }
    });

    // dropdown button
    const langBtn = document.querySelector(".lang-btn");
    if (langBtn) {
        langBtn.textContent = data.language;
    }

    localStorage.setItem("language", lang);
}

// ==========================
// Dropdown
// ==========================

document.querySelectorAll(".dropdown-item").forEach(item => {
    item.addEventListener("click", function (e) {
        e.preventDefault();
        const lang = this.dataset.lang;
        changeLanguage(lang);
    });
});

// ==========================
// Saqlangan til
// ==========================

const saved = localStorage.getItem("language") || "uz";
changeLanguage(saved);