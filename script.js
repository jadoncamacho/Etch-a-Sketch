// Etch-a-Sketch Vanilla JavaScript Project
// Author: Jadon Camacho
// Date: 8/5/2026


// function to create a grid of variable size
// fills container of fixed size evenly
// adds event listener to fill background color of cell on mouse hover
// params: size
function createGrid(size) {
    const CELL_SIZE = 100 / size; // percentage-based size for cells to fit to container
    const container = document.querySelector(".grid-container");
    container.innerHTML = ""; // clear container
    for (let i = 0; i < size * size; i++) {
        const cell = document.createElement("div");
        cell.classList.add("grid-cell");
        cell.style["height"] = `${CELL_SIZE}%`
        cell.style["width"] = `${CELL_SIZE}%`
        container.appendChild(cell);

        // draw on mouse hover
        cell.addEventListener("mousemove", () => {
            cell.style["background-color"] = "black";
        });
    }
}

// GRID SIZING
const slider = document.querySelector(".slider");
const sliderVal = document.querySelector(".slider-val");

sliderVal.textContent = slider.value; // display default val
createGrid(slider.value); // create grid at default val
slider.addEventListener("input", () => {
    sliderVal.textContent = slider.value;
    createGrid(slider.value);
})


