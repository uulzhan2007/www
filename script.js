let btn1 = document.getElementById("btn1");
let btn2 = document.getElementById("btn2");
let btn3 = document.getElementById("btn3");

let info = document.getElementById("info");

function resetButtons() {
  btn1.style.backgroundColor = "lightgray";
    btn2.style.backgroundColor = "lightgray";
    btn3.style.backgroundColor = "lightgray";
}

btn1.onclick = function() {
    resetButtons();
 btn1.style.backgroundColor = "lightblue";
 info.innerHTML = "HTML (HyperText Markup Language) — это стандартный язык разметки для создания веб-страниц и веб-приложений. Он используется для структурирования контента на веб-странице, определяя такие элементы, как заголовки, абзацы, ссылки, изображения и другие мультимедийные объекты. HTML позволяет браузерам правильно отображать текст и медиа, а также взаимодействовать с пользователями через формы и другие элементы интерфейса.";
}

btn2.onclick = function() {
    resetButtons();
 btn2.style.backgroundColor = "lightblue";
 info.innerHTML = "CSS (Cascading Style Sheets) — это язык стилей, который используется для оформления веб-страниц, написанных на HTML или XML. Он позволяет отделять структуру контента от его внешнего вида, управляя такими параметрами, как цвет, размер, шрифты и расположение элементов. Благодаря CSS можно создавать единый стиль для разных устройств (экран, печать, мобильный) и легко вносить изменения в дизайн всего сайта. ";
}


btn3.onclick = function() {
    resetButtons();
 btn3.style.backgroundColor = "lightblue";
 info.innerHTML = "JavaScript — это язык программирования, который используется для создания интерактивных элементов на веб-страницах. Он позволяет добавлять динамическое поведение, обрабатывать события (например, клики мыши или ввод с клавиатуры), изменять содержимое страницы без перезагрузки и взаимодействовать с сервером. JavaScript широко применяется для создания веб-приложений, игр, а также для разработки серверной части с помощью платформы Node.js.";
}