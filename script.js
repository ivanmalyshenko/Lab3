// ЛР 3 – маніпуляції з DOM для галереї зображень

// Находим элементы
const gallery = document.getElementById("gallery");
const btnUp = document.getElementById("btnUp");
const btnDown = document.getElementById("btnDown");

const imgWidthInput = document.getElementById("imgWidth");
const imgHeightInput = document.getElementById("imgHeight");
const borderWidthInput = document.getElementById("borderWidth");
const altTextInput = document.getElementById("altText");

const applyBtn = document.getElementById("applyBtn");
const resetBtn = document.getElementById("resetBtn");
const info = document.getElementById("info");

let selectedImg = null; // тут хранится выбранное изображение

// ---------- ВЫБОР ИЗОБРАЖЕНИЯ ----------

// обработчик клика по любой картинке в галерее
gallery.addEventListener("click", function (event) {
    const target = event.target;

    // проверяем, что клик именно по <img>
    if (target && target.classList.contains("gallery-item")) {
        selectImage(target);
    }
});

function selectImage(img) {
    // убрать выделение со всех
    const all = gallery.querySelectorAll(".gallery-item");
    all.forEach(function (item) {
        item.classList.remove("selected");
    });

    // выделить текущий
    img.classList.add("selected");
    selectedImg = img;

    // заполнить поля формы текущими значениями
    const currentWidth = parseInt(img.style.width || img.width, 10);
    const currentHeight = parseInt(img.style.height || img.height, 10);
    const currentBorderWidth = getBorderWidth(img);

    imgWidthInput.value = currentWidth;
    imgHeightInput.value = currentHeight;
    borderWidthInput.value = currentBorderWidth;
    altTextInput.value = img.alt || "";

    info.textContent = "Вибрано зображення з alt=\"" + (img.alt || "") + "\".";
}

// вспомогательная функция: получить толщину рамки
function getBorderWidth(img) {
    const bw = window.getComputedStyle(img).borderWidth;
    const value = parseInt(bw, 10);
    return isNaN(value) ? 0 : value;
}

// ---------- ПЕРЕМЕЩЕНИЕ ВВЕРХ/ВНИЗ ----------

btnUp.addEventListener("click", function () {
    if (!selectedImg) {
        alert("Спочатку виберіть зображення у галереї.");
        return;
    }

    const prev = selectedImg.previousElementSibling;
    if (prev) {
        // меняем местами выбранный элемент и предыдущий
        gallery.insertBefore(selectedImg, prev);
    }
});

btnDown.addEventListener("click", function () {
    if (!selectedImg) {
        alert("Спочатку виберіть зображення у галереї.");
        return;
    }

    const next = selectedImg.nextElementSibling;
    if (next) {
        // вставляем следующий элемент перед выбранным (тем самым выбранный уходит вниз)
        gallery.insertBefore(next, selectedImg);
    }
});

// ---------- ИЗМЕНЕНИЕ ПАРАМЕТРОВ КАРТИНКИ ----------

applyBtn.addEventListener("click", function () {
    if (!selectedImg) {
        alert("Спочатку виберіть зображення у галереї.");
        return;
    }

    // получаем значения из полей
    const newWidth = parseInt(imgWidthInput.value, 10);
    const newHeight = parseInt(imgHeightInput.value, 10);
    const newBorderWidth = parseInt(borderWidthInput.value, 10);
    const newAlt = altTextInput.value;

    // изменяем стили и alt
    if (!isNaN(newWidth) && newWidth > 0) {
        selectedImg.style.width = newWidth + "px";
    }
    if (!isNaN(newHeight) && newHeight > 0) {
        selectedImg.style.height = newHeight + "px";
    }
    if (!isNaN(newBorderWidth) && newBorderWidth >= 0) {
        selectedImg.style.borderWidth = newBorderWidth + "px";
        selectedImg.style.borderStyle = "solid";
        selectedImg.style.borderColor = "#000000";
    }
    selectedImg.alt = newAlt;

    info.textContent = "Параметри зображення оновлено.";
});

resetBtn.addEventListener("click", function () {
    if (!selectedImg) {
        alert("Немає вибраного зображення.");
        return;
    }

    selectedImg.classList.remove("selected");
    selectedImg.style.width = "";
    selectedImg.style.height = "";
    selectedImg.style.borderWidth = "";
    selectedImg.style.borderStyle = "";
    selectedImg.style.borderColor = "";
    // alt оставим, чтобы не терять информацию

    selectedImg = null;
    imgWidthInput.value = "";
    imgHeightInput.value = "";
    borderWidthInput.value = "";
    altTextInput.value = "";

    info.textContent = "Вибір скинуто.";
});
