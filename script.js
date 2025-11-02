const refreshBtn = document.getElementById("refreshBtn");
const codeBox = document.getElementById("codeBox");

function generateOTP() {
  codeBox.innerHTML = "";

  for (let i = 0; i < 4; i++) {
    let randomNumber = Math.floor(Math.random() * 10);
    let digitDiv = document.createElement("div");
    digitDiv.classList.add("digit");
    digitDiv.textContent = randomNumber;
    codeBox.appendChild(digitDiv);
  }
}

generateOTP();

refreshBtn.addEventListener("click", generateOTP);
