let divBox = document.getElementById("container");
divBox.style.display = "flex";

for (let i = 0; i < 256; i++) {
    let divChild = document.createElement("div");
    divBox.appendChild(divChild);
    divChild.addEventListener("mouseover", (e) => {
        e.target.style.backgroundColor = "black";
    });
};

