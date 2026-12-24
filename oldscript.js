const firebaseConfig = {

  apiKey: "AIzaSyAp_FpPiaU1QtcHffG4UIm4ZYs1ilykhXI",

  authDomain: "advent-tree-2075b.firebaseapp.com",

  databaseURL: "https://advent-tree-2075b-default-rtdb.firebaseio.com",

  projectId: "advent-tree-2075b",

  storageBucket: "advent-tree-2075b.firebasestorage.app",

  messagingSenderId: "8570825527",

  appId: "1:8570825527:web:cce7542ce682e51e1788b2"

};
firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");

const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("hangbutton");
const cancelButton = document.getElementById("cancelbutton");
 
const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");
 
const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readImg = document.getElementById("readImg");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");
const picker = document.getElementById("picker");
const custom = document.getElementById("customInput");

let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;
let sign = 0;

function showGift(gift) {
    const image = document.createElement("img");
    image.src = gift.picture;
    image.className = "gift";
    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";
 
    image.addEventListener("click", function () {
        if (Math.random() > .5) {
            sign = -1;
        } else {
            sign = 1;
        };
        readGift.src = gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = "from " + gift.name;
        readImg.src = gift.img;
        readBox.showModal();
        readImg.style.transform = "rotate(" + (Math.floor(Math.random() * 11) * sign) + "deg)";
    });
 
    tree.appendChild(image);
 
    giftCount = giftCount + 1;
    count.textContent = "gifts: " + giftCount;
}

notebook.on("child_added", function (snapshot) {
    showGift(snapshot.val());
});

hangButton.addEventListener("click", function () {
    placing = true;
    tree.classList.add("placing");
    hint.hidden = false;
    hangButton.hidden = true;
    cancelButton.hidden = false;
});

function stopPlacing() {
    placing = false;
    tree.classList.remove("placing");
    hint.hidden = true;
    hangButton.hidden = false;
    cancelButton.hidden = true;
}
 
cancelButton.addEventListener("click", stopPlacing);

tree.addEventListener("click", function (event) {
    if (!placing) return;
 
    const box = tree.getBoundingClientRect();
    tapX = Math.round((event.clientX - box.left) / box.width * 100);
    tapY = Math.round((event.clientY - box.top) / box.height * 100);
 
    stopPlacing();
    writeBox.showModal();
});

form.addEventListener("submit", function (event) {
    event.preventDefault();
    let picture = form.querySelector("input[name='gift']:checked").value;
    if (form.querySelector("input[name='gift']:checked").value === "custom"){
        picture = custom.value;
    };
    notebook.push({
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        picture: picture,
        img: imageInput.value.trim(),
        x: tapX,
        y: tapY
    });
 
    messageInput.value = "";
    writeBox.close();
});

formCancel.addEventListener("click", function () {
    writeBox.close();
});
 
closeButton.addEventListener("click", function () {
    readBox.close();
});

function customCheck() {
    console.log(form.querySelector("input[name='gift']:checked").value);
    if (form.querySelector("input[name='gift']:checked").value === "custom"){
        custom.hidden = false;
    } else {
        custom.hidden = true;
    };
};