const decrease = document.querySelector('#decrease')
const reset = document.querySelector('#reset')
const increase = document.querySelector('#increase')
const output = document.querySelector('#output')

let count = 0

function abc() {
    output.style.color = (count === 0) ? 'gray' : (count > 0) ? 'green' : 'red';
}


increase.addEventListener("click", () => {
    output.innerHTML = ++count;
    abc();
})

reset.addEventListener("click", () => {
    count = 0
    output.innerHTML = count;
    abc();
})

decrease.addEventListener("click", () => {
    output.innerHTML = count--;
    abc();
})