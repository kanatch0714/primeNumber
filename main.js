import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";



const firebaseConfig = {
apiKey: "AIzaSyAR76dTrbM68PJEH4pD-WzJj9ILtTjsL2s",
authDomain: "primenumberhistory.firebaseapp.com",
projectId: "primenumberhistory",
storageBucket: "primenumberhistory.firebasestorage.app",
messagingSenderId: "375063226663",
appId: "1:375063226663:web:68b790fdee82c12f47a102"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);



//!!!!!!!!
let primeNumberDataBase = []

const inputNumber = document.getElementById('prime-number')
const inputBtn = document.getElementById('add-btn')
const sortMenu = document.getElementById('sort-select')
const list = document.getElementById('list');
const statusArea = document.getElementById('status');
const today = new Date().toLocaleDateString('ja-JP');

const curPrimeNums = document.getElementById('cur-prime-numbers')

function judgePrime(num) {
    const goal = Math.floor(num**(0.5)) +1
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
        const item = primeNumberDataBase[i]
        const container = document.createElement("div");
        const primeNumber = document.createElement("p");
        const date = document.createElement("p");

        const badgeContainer = document.createElement("div"); 
        badgeContainer.className = "badge-container";
        badgeContainer.style.display = "flex";
        badgeContainer.style.gap = "5px";
        badgeContainer.style.marginLeft = "10px";
        
        primeNumber.textContent = item.value
        date.textContent = item.date
        primeNumber.className = "primeNumber"
        container.className = "container"
        date.className = "date"

        if (item.numberType) {
            if (item.numberType.isMersenne) {
                badgeContainer.insertAdjacentHTML("beforeend", `<p style="color: yellow, font-size: 5px">メルセンヌ</p>`);
            }
        }

        container.appendChild(primeNumber)
        container.appendChild(badgeContainer)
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
        const item = temp[i]
        const container = document.createElement("div");
        const primeNumber = document.createElement("p");
        const date = document.createElement("p");

        const badgeContainer = document.createElement("div"); 
        badgeContainer.className = "badge-container";
        badgeContainer.style.display = "flex";
        badgeContainer.style.gap = "5px";
        badgeContainer.style.marginLeft = "10px";

        primeNumber.textContent = temp[i].value
        date.textContent = temp[i].date
        primeNumber.className = "primeNumber"
        container.className = "container"
        date.className = "date"

        if (item.numberType) {
            if (item.numberType.isMersenne) {
                badgeContainer.insertAdjacentHTML("beforeend", `<p style="color: #ffeb3b; margin: 0;">メルセンヌ</p>`);
            }
        }

        container.appendChild(primeNumber)
        container.appendChild(badgeContainer)
        container.appendChild(date)

        list.appendChild(container)
    }
}

function showStatus() {
    curPrimeNums.textContent = `集めた素数：${primeNumberDataBase.length} 個`
}

function judgeType(num) {
    const isMersenne = ((num + 1) & num) === 0;

    const originalStr = num.toString();
    const reversedStr = originalStr.split('').reverse().join('');
    const isPalindrome = originalStr === reversedStr;

    const digits = originalStr.split('');
    const isAllOne = digits.every(d => d === "1");
    
    return { isMersenne, isPalindrome, isAllOne };
}


inputNumber.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        inputBtn.click();
    }
});




inputBtn.addEventListener("click", async ()=> {
    const num = Number(inputNumber.value)
    const types = judgeType(num);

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

    showStatus()
    //データベースに保存
    try {
        await addDoc(collection(db, "primes"), {
            value: num,
            date: new Date().toLocaleDateString('ja-JP'),
            numberType: {
                isMersenne: types.isMersenne,
                isPalindrome: types.isPalindrome,
                isAllOne: types.isAllOne
            },
            createdAt: Date.now(),
            user: null
        });
        console.log("FB:Saved");
    } catch (error) {
        console.error("FB:Err to save", error);
    }

    inputNumber.value = ""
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

onSnapshot(collection(db, "primes"), (snapshot) => {

    primeNumberDataBase = snapshot.docs.map(doc => doc.data());
    primeNumberDataBase.sort((a, b) => (a.createdAt ?? 0) - (b.createdAt ?? 0));

    sortMenu.dispatchEvent(new Event("change"));
    console.log("FB:Updated list", primeNumberDataBase);
});
