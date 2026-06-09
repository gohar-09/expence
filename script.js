const bell = document.querySelector("#bell")
const people = document.querySelector("#people")
console.log(bell)
const tip = document.querySelector("#tip")
const calculate = document.querySelector("#calculate")
const result = document.querySelector(".result")
calculate.addEventListener("click", function () {
    let bellValue = Number(bell.value)
    let peopleValue = Number(people.value)
    let tipValue =Number( tip.value)
    if (bellValue <= 0) {
        result.textContent = "Bill amount must be greater than 0"
        result.style.color = "red"
        // result.setAttribute("class","result error")
    }
    else if (peopleValue <= 0) {
        result.textContent = "Number of people must be at least 1"
        result.style.color = "red"
        // result.setAttribute("class","result error")
    }
    else if (tipValue < 0) {
        result.textContent = "Tip cannot be negative"
        result.style.color = "red"
        // result.setAttribute("class", "result error")
    }
    else {
        let amount = bellValue + bellValue * tipValue / 100
        let person = Math.round(amount / peopleValue)
        result.innerHTML = `Total Amount: ${amount}AMD <br>
Per Person: ${person}AMD`
        result.setAttribute("class", "result correct")
    }
})