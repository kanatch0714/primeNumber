//!!!!!!!!!
const primeNumberDataBase = []

const inputNumber = document.getElementById('prime-number')
const inputBtn = document.getElementById('add-btn')
const sortMenu = document.getElementById('sort-select')

const list = document.getElementById('list')
const today = new Date().toLocaleDateString('ja-JP');

function judgePrime(num) {
    goal = Math.floor(num**(0.5)) +1
    for (let i = 2; i<goal; i++) {
        if (num%i === 0) {
            return false
        }
    }
    return true
}

function showPrime() {
    list.replaceChildren();
    for (let i = 0; i < primeNumberDataBase.length; i++) {
        const container = document.createElement("div");
        const primeNumber = document.createElement("p");
        const date = document.createElement("p");

        primeNumber.textContent = primeNumberDataBase[i].value
        date.textContent = primeNumberDataBase[i].date
        primeNumber.className = "primeNumber"
        container.className = "container"
        date.className = "date"

        container.appendChild(primeNumber)
        container.appendChild(date)
        list.appendChild(container)
    }
}
function showPrimeSorted(flag) {
    list.replaceChildren();
    //大きさ順番にソート
    let temp = [...primeNumberDataBase];
    //昇順
    if (flag) {
        temp.sort((a, b) => a.value - b.value);
    }
    //降順
    else {
        temp.sort((a, b) => b.value - a.value);
    }

    for (let i = 0; i < temp.length; i++) {
        const container = document.createElement("div");
        const primeNumber = document.createElement("p");
        const date = document.createElement("p");

        primeNumber.textContent = temp[i].value
        date.textContent = temp[i].date
        primeNumber.className = "primeNumber"
        container.className = "container"
        date.className = "date"

        container.appendChild(primeNumber)
        container.appendChild(date)
        list.appendChild(container)
    }
}

inputNumber.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        inputBtn.click();
    }
});

inputBtn.addEventListener("click", ()=> {
    num = Number(inputNumber.value)
    if (num % 1 !== 0 || num < 2) {
        alert("2以上の整数を入力してください")
        return
    }
    if (! judgePrime(num)) {
        alert("素数ではありません")
        return
    }
    //ダブりを弾く
    const values = primeNumberDataBase.map(item => Number(item.value));
    if (values.includes(num)) {
        alert("すでに登録されています")
        return
    }

    //データベースに保存
    primeNumberDataBase.push({value: num, date: today, user: null})
    console.log(primeNumberDataBase)

    inputNumber.value = ""

    showPrime()
})

sortMenu.addEventListener("change", ()=> {
    if (sortMenu.value === "date-asc") {
        showPrime()
    }
    else if (sortMenu.value === "asc") {
        showPrimeSorted(true)
    }
    else {
        showPrimeSorted(false)
    }
})

