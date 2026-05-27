let counter = 0;
const value = document.getElementById("value")
value.textContent=counter;

const increase = document.getElementById("increase")
increase.addEventListener('click', () => value.textContent=++counter)
const decrease = document.getElementById("decrease")
decrease.addEventListener('click', () => value.textContent=--counter)
const reset = document.getElementById("reset")
reset.addEventListener('click', () => {
  counter = 0
  value.textContent=counter
})




