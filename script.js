let divBox = document.getElementById("container");
divBox.style.display = "flex";

let btn16 = document.getElementById("btn-16");
let btn32 = document.getElementById("btn-32");
let btn64 = document.getElementById("btn-64");
let btnReset = document.getElementById("reset-btn");

const colors = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "cyan"];

function createGrid(size) {
    divBox.innerHTML = ""

    for (let i = 0; i < size * size; i++) {
        let divChild = document.createElement("div");
        divBox.appendChild(divChild);

        divChild.style.width = (960 / size) + "px";
        divChild.style.height = (960 / size) + "px";

        divChild.addEventListener("mouseover", (e) => {
            const randomIndex = Math.floor(Math.random() * colors.length);
            e.target.style.backgroundColor = colors[randomIndex];
        });
    };
};

btn16.addEventListener("click", () => {
    createGrid(16);
});

btn32.addEventListener("click", () => {
    createGrid(32);
});

btn64.addEventListener("click", () => {
    createGrid(64);
});

btnReset.addEventListener("click", () => {
    divBox.innerHTML = "";
});

