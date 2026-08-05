// Etch-a-Sketch Vanilla JavaScript Project
// Author: Jadon Camacho
// Date: 8/5/2026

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
    }
}



createGrid(16);
