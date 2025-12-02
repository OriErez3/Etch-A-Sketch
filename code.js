let grids = 16;
const reset = document.getElementById("reset")
const container = document.getElementById("container");

function createGrid(rows, cols){
    let cell;
    
    for (let c = 0; c < (rows*cols); c++){
        cell = document.createElement("div");
        cell.classList.add("grid-item");
        container.appendChild(cell);
    };
    const cells = document.getElementsByClassName("grid-item");

    for (let cell of cells){
   cell.addEventListener('mouseover', ()=> {
        cell.classList.add("blues");
    })
}


};
reset.addEventListener("click", () =>{
    const cells = document.getElementsByClassName("grid-item");
    grids = parseInt(prompt("How many squares?"));
    if (grids>100){
        while(grids>100){
            grids = prompt("Too many squares, how many squares? (below 100)")
            }
        }
    while (cells.length > 0){
        cells[0].remove();
    }
    createGrid(grids,grids);
    })




createGrid(grids,grids)