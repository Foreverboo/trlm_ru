let count = 0;

const elButton1 = document.querySelector('#button1');
const elButton2 = document.querySelector('#button2');
const elsPAN = document.querySelector('#span');
const elP = document.querySelector('.text')

elButton1.addEventListener('click', () => {
    count++;
    elP.textContent = `Sanash tugmasi ${count} marta bosildi.`
});

elButton2.addEventListener("click", () => {
  count = 0;
  elP.textContent = ""
  elsPAN.textContent = "";
});