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
const imageInput = document.getElementById("imageInput");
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
const shadow = document.getElementById("shadow");
const current = document.getElementById("current");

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
        if (gift.img === "") {
            readImg.style.display = "none";
        } else {
            readImg.style.display = "inline";
        }
        readImg.src = gift.img;
        readBox.showModal();
        readImg.style.transform = "rotate(" + (Math.floor(Math.random() * 11) * sign) + "deg)";
        readTitle.innerHTML = gift.songTitle;
        readLink.href = gift.songLink;
    });
 
    placeArea.appendChild(image);
 
    giftCount = giftCount + 1;
    count.textContent = "songs: " + giftCount;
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
    console.log({
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        picture: picture,
        img: imageInput.value.trim(),
        songLink: songLinkInput.value.trim(),
        songTitle: sontTitleInput.value.trim(),
        x: tapX,
        y: tapY
    })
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

const audio = document.getElementById("audio"); // you play audio through this
const canvas = document.getElementById("canvas"); // the tag we draw our visualizer to
const ctx = canvas.getContext("2d"); // allows us to draw to the canvas
const playButton = document.getElementById("play");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight / 2;

let audioCtx; // lets us interact with the browser's audio
let analyzer; // the audio analyzer!
let data; // frequency data
let startX;
let startY;
let isPlaying = false;

function playSong() {
    console.log("guh")
    audio.src = readLink.href;
    audio.play();
    current.innerHTML = "current song: " + readTitle.innerHTML;
    isPlaying = true;
    playButton.innerHTML = "pause";
};

audio.onplay = () => { // upon playing the song
    console.log("play");
    if (!audioCtx) { // make sure everything is only initialized once
        audioCtx = new AudioContext(); // if the browser-audio connection doesn't exist, create it!

        const source = audioCtx.createMediaElementSource(audio); // audio source
        analyzer = audioCtx.createAnalyser();

        source.connect(analyzer); // connect analyzer to the audio 
        analyzer.connect(audioCtx.destination); // send to your speakers

        analyzer.fftSize = 512; // scary fast fourier transform, the math that lets this happen
        fftSize: analyzer.smoothingTimeConstant = 0.9;
        data = new Uint8Array(analyzer.frequencyBinCount); // array of frequencies!
        console.log(data);
        draw();
    }

    audioCtx.resume();
};

function draw() { // define a function called 'draw'
    analyzer.getByteFrequencyData(data);
    console.log(analyzer.getByteFrequencyData(data));

    ctx.clearRect(0, 0, canvas.width, canvas.height); // clear any other rectangles

    const barWidth = canvas.width / data.length; // define a bar width

    for (let i = 0; i < data.length; i++) { // loop through all frequencies in our data
        
        
        const height = data[i] / 600 * window.innerHeight;

        ctx.fillStyle = `hsla(0, 50%, ${height / window.innerHeight * 100}%, .5)`;
        ctx.strokeStyle = `hsla(120, 50%, ${height / window.innerHeight * 100}%, .5)`;
        ctx.beginPath();
        if (i != 0){
            ctx.moveTo(startX, startY);
        } else {
            ctx.moveTo(0, canvas.height - height);
        }
        ctx.lineTo(i * barWidth + barWidth / 2, canvas.height - height);
        ctx.lineTo(i * barWidth + barWidth / 2, canvas.height);
        if (i != 0){
            ctx.lineTo(startX, canvas.height)
        } else {
            ctx.lineTo(0, canvas.height)
        }
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.fill();

        

        
        /*
        ctx.fillRect(
            i * barWidth,
            canvas.height - height,
            barWidth,
            height
        ); // create one bar!
        */
        startX = i * barWidth + barWidth / 2;
        startY = canvas.height - height;
    }
    requestAnimationFrame(draw);
};

function togglePlay(){
    console.log(audio.duration);
    if (isPlaying) {
        audio.pause();
        isPlaying = false;
        playButton.innerHTML = "play";
    } else {
        audio.play();
        isPlaying = true;
        playButton.innerHTML = "pause";
    };
};