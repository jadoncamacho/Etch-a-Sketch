// Etch-a-Sketch Vanilla JavaScript Project
// Author: Jadon Camacho
// Date: 8/5/2026

const CELL_SIZE = 100 / GRID_SIZE; // percentage-based size for cells to fit to container

function createGrid(size) {
    const container = document.querySelector(".grid-container");
    container.innerHTML = ""; // clear container
    for (let i = 0; i < GRID_SIZE * GRID_SIZE; i++) {
        const cell = document.createElement("div");
        cell.classList.add("grid-cell");
        cell.style["height"] = `${CELL_SIZE}%`
        cell.style["width"] = `${CELL_SIZE}%`
        container.appendChild(cell);
    }
}

createGrid(16);
