const box = document.querySelector(".box");
const input = document.querySelector(".input");
const resizeBtn = document.querySelector(".resize");
const resetBtn = document.querySelector(".reset");
const colorbtn = document.querySelector(".color")
const noColorbtn = document.querySelector(".noColor")
let current_color = "gray"

function getLightRandomRGB(min = 128) {
  const range = 256 - min;
  const r = Math.floor(Math.random() * range) + min;
  const g = Math.floor(Math.random() * range) + min;
  const b = Math.floor(Math.random() * range) + min;
  return `rgb(${r}, ${g}, ${b})`;
}



function createGrid(size) {
    box.innerHTML = "";
    box.style.setProperty("--grid-size", size);

    for (let i = 0; i < size * size; i++) {
        const sqr = document.createElement("div");
        sqr.classList.add("sqr");
        sqr.addEventListener("mouseenter", () => {
                    if (current_color === "gray") {
                        sqr.style.backgroundColor = "black";
                    } else {
                        sqr.style.backgroundColor = getLightRandomRGB();
                    }
                });

        box.appendChild(sqr);
    }
}

createGrid(16);

resizeBtn.addEventListener("click", () => {
    const text = input.value.trim();
    const size = Number(text);
    
    if (Number.isInteger(size) && size >= 2 && size <= 100) {
        input.value = ""
        createGrid(size);
    }
});

resetBtn.addEventListener("click", () => {
    const currentSquares = box.querySelectorAll(".sqr");
    for (const square of currentSquares) {
        square.style.backgroundColor = "rgb(196, 196, 196)";
    }
});

colorbtn.addEventListener("click",() => {
    if( current_color != "rainbow"){
        current_color = "rainbow"
    }

})
noColorbtn.addEventListener("click",()=>{
    if(current_color != "gray"){
        current_color = "gray"
    }
})