inputNumber = document.getElementById('prime-number')
inputText = document.getElementById('text')
inputBtn = document.getElementById('add-btn')

list = document.getElementById('list')

function judgePrime(num) {
    goal = Math.floor(num**(0.5)) +1
    for (let i = 2; i<goal; i++) {
        if (num%i === 0) {
            return false
        }
    }
    return true
}



inputBtn.addEventListener("click", ()=> {
    num = Number(inputNumber.value)
    if (num % 1 !== 0 || num < 2) {
        alert("2以上の整数を入力してください")
        return
    }

    if (judgePrime(inputNumber.value)) {
        const container = document.createElement("div");

        const primeNumber = document.createElement("p");
        const description = document.createElement("p");

        primeNumber.textContent = inputNumber.value
        description.textContent = inputText.value
        primeNumber.className = "primeNumber"
        description.className = "description"
        container.className = "container"

        container.appendChild(primeNumber)
        container.appendChild(description)
        list.appendChild(container)
    }
    else {
        alert("素数ではありません")
    }

})

