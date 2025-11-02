const container = document.querySelector(".container");
const clearBtn = document.querySelector(".clearBtn");
const eraserBtn = document.querySelector(".eraserBtn");
const gridSize = document.querySelector("#gridSize");
const rainbowBtn = document.querySelector(".rainbowBtn");
const colorPicker = document.querySelector("#colorPicker");
const bgColor = document.querySelector("#bgColor");

createGrid();
gridBgColor(bgColor.value);

const tools = { eraser: false, rainbow: false };

function createGrid(size = 16) {
  for (let i = 0; i < size; i++) {
    const row = createRow();
    for (let j = 0; j < size; j++) {
      const column = createColumn();
      row.appendChild(column);
    }
    container.appendChild(row);
  }
}

function createColumn() {
  const columnDiv = document.createElement("div");
  columnDiv.classList.add("columnDiv");
  return columnDiv;
}

function createRow() {
  const rowDiv = document.createElement("div");
  rowDiv.classList.add("rowDiv");
  return rowDiv;
}

function generateRandomColors() {
  return (
    "#" +
    [0, 0, 0]
      .map(() =>
        Math.floor(Math.random() * 256)
          .toString(16)
          .padStart(2, "0")
      )
      .join("")
  );
}

function addColor(e) {
  if (!tools.rainbow) {
    e.target.style.backgroundColor = colorPicker.value;
  } else {
    e.target.style.backgroundColor = generateRandomColors();
  }
}

function toggleTool(tool) {
  tools[tool] = !tools[tool];
}

function removeBgColor(e) {
  e.target.style.backgroundColor = "";
}

function toggleBgColor(tool, element) {
  if (tools[tool]) {
    element.style.cssText = "background-color: black; color: #faebd7";
  } else {
    element.style.cssText = "";
  }
}

function removeRow() {
  const rowDivs = container.querySelectorAll(".rowDiv");
  rowDivs.forEach((rowDiv) => {
    rowDiv.remove();
  });
}

function gridBgColor(color) {
  container.style.backgroundColor = color;
}

rainbowBtn.addEventListener("click", (e) => {
  toggleTool("rainbow");
  toggleBgColor("rainbow", rainbowBtn);
});

bgColor.addEventListener("input", (e) => {
  gridBgColor(e.target.value);
});

gridSize.addEventListener("change", (e) => {
  removeRow();
  if (e.target.value == 32) {
    createGrid(32);
  } else if (e.target.value == 64) {
    createGrid(64);
  } else if (e.target.value == 100) {
    createGrid(100);
  } else {
    createGrid();
  }
});

clearBtn.addEventListener("click", (e) => {
  const columnDiv = container.querySelectorAll(".columnDiv");
  columnDiv.forEach((element) => (element.style.backgroundColor = ""));
});

container.addEventListener("mousedown", (e) => {
  if (!tools.eraser) {
    container.addEventListener("mouseover", addColor);
  } else {
    container.addEventListener("mouseover", removeBgColor);
  }
});

document.addEventListener("mouseup", (e) => {
  if (!tools.eraser) {
    container.removeEventListener("mouseover", addColor);
  } else {
    container.removeEventListener("mouseover", removeBgColor);
  }
});

eraserBtn.addEventListener("click", (e) => {
  toggleTool("eraser");
  toggleBgColor("eraser", eraserBtn);
});
