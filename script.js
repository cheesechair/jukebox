const firebaseConfig = {

  apiKey: "AIzaSyBXA6rPmi06IEuRxWCgUIiNJSk1zk3AFxg",

  authDomain: "jukebox-4c1e4.firebaseapp.com",

  databaseURL: "https://jukebox-4c1e4-default-rtdb.firebaseio.com",

  projectId: "jukebox-4c1e4",

  storageBucket: "jukebox-4c1e4.firebasestorage.app",

  messagingSenderId: "474163957890",

  appId: "1:474163957890:web:5a8e45f0cfa2da817b249b"

};

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("messages");

const placeArea = document.getElementById("placeArea");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("sendButton");
const cancelButton = document.getElementById("cancelButton");
 
const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const imageInput = document.getElementById("messageInput");
const songLinkInput = document.getElementById("songLinkInput");
const sontTitleInput = document.getElementById("songTitleInput");
const formCancel = document.getElementById("formCancel");
 
const readBox = document.getElementById("readBox");
const readIcon = document.getElementById("readIcon");
const readMessage = document.getElementById("readMessage");
const readImg = document.getElementById("readImg");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");
const picker = document.getElementById("picker");
const custom = document.getElementById("customInput");
const readTitle = document.getElementById("songTitle");
const readLink = document.getElementById("songLink");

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
        readIcon.src = gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = "from " + gift.name;
        readImg.src = gift.img;
        readBox.showModal();
        readImg.style.transform = "rotate(" + (Math.floor(Math.random() * 11) * sign) + "deg)";
        readTitle.innerHTML = gift.songTitle;
        readLink.href = gift.songLink;
    });
 
    placeArea.appendChild(image);
 
    giftCount = giftCount + 1;
    count.textContent = "gifts: " + giftCount;
}

notebook.on("child_added", function (snapshot) {
    showGift(snapshot.val());
});

hangButton.addEventListener("click", function () {
    placing = true;
    placeArea.classList.add("placing");
    hint.hidden = false;
    hangButton.hidden = true;
    cancelButton.hidden = false;
});

function stopPlacing() {
    placing = false;
    placeArea.classList.remove("placing");
    hint.hidden = true;
    hangButton.hidden = false;
    cancelButton.hidden = true;
}
 
cancelButton.addEventListener("click", stopPlacing);

placeArea.addEventListener("click", function (event) {
    if (!placing) return;
 
    const box = placeArea.getBoundingClientRect();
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
        songLink: songLinkInput.value.trim(),
        songTitle: sontTitleInput.value.trim(),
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