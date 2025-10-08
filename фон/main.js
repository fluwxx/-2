let color = prompt("Введите цвет фона (red, blue, green и т.д.):").toLowerCase();

const validColors = ["red", "blue", "green", "yellow", "purple", "orange", "pink", "gray", "black", "white"];
const title = document.getElementById("title");

if (validColors.includes(color)) {
    document.body.style.backgroundColor = color;
    title.innerText = `Фон изменён на ${color}`;
} else {
    title.innerText = "Ошибка! Введите корректный цвет";
}