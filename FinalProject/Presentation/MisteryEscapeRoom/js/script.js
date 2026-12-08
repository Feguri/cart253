/**
 * Mistery Escape Room
 * Felipe Paiva
 * 
 * In this game, you are tasked to escape a room by solving a series of mini puzzles
 */
"use strict";
let doorOpeningSound;
let doorOpeningSound2;
let doorClosedSound;
let keyPickSound;
let purpleKey;
let doorOpenImg;
let doorOpen = false;
let keyReady = false;

// Each room: bg (required), door, openDoor (falls back to open.png), key, character, texts, answer.
// Sprite x/y are offsets from canvas center (0, 0 = center). Resolved in setup after createCanvas.
let rooms = [
    {
        bg: 'assets/images/Room1-img.png',
        door: 'assets/images/Room1-door.png',
        openDoor: 'assets/images/Room1-OpenDoor.png',
        key: { name: "firstRoomKey", path: 'assets/images/key.png', x: -500, y: 120, width: 100, height: 100 },
        texts: [
            "Grab the key by clicking on it, put it in you inventory.It will allow you to open the door",
            ["You really though it was going to be that easy? No. Life is not all sunshine and rainbows.",
                "Unlock the door by answering this riddle:",
                "What is the answer to the ultimate question of life, the universe, and everything?"
            ]
        ],
        answer: "42"
    },
    {
        bg: 'assets/images/Room2-img.png',
        door: 'assets/images/Room2-door.png',
        openDoor: 'assets/images/Room2-OpenDoor.png',
        texts: [
            "Congratulations in passing your previous room. Things will get harder from now on.",
            ["Clicking on the golden key will let you open a room, so use it wisely.",
                "What goes up, but never comes down?"]
        ],
        answer: "age"
    },
    {
        bg: 'assets/images/Room3-img.png',
        door: 'assets/images/Room3-door.png',
        openDoor: 'assets/images/Room3-OpenDoor.png',
        character: {
            path: 'assets/images/character.png',
            x: 0,
            y: 0,
        },
        texts: [
            ["You're getting good at this huh?", "Hopefully you haven't used your key yet.", "Again, it will come in handy."],
            "What is the color of the wizard you see?",
        ],
        answer: "green"
    },
    {
        bg: 'assets/images/Room4-img.png',
        door: 'assets/images/Room4-door.png',
        openDoor: 'assets/images/Room4-OpenDoor.png',
        chest: {
            path: 'assets/images/chest-closed.png',
            openPath: 'assets/images/chest-opened.png',
            x: 200,
            y: 100,
        },
        texts: [
            "Ha-ha. Good luck with this one.",
            ["There is no answer (unless you're cheating)",
                "you need to open this chest... with a golden key.",
            ]
        ],
        answer: "jaskldfj;alsdkfj;l kjwef;o43iq rpw0f oipq"
    },
    {
        bg: 'assets/images/Room5-img.png',
        door: 'assets/images/Room5-door.png',
        openDoor: 'assets/images/Room5-OpenDoor.png',
        texts: [
            "Congratulations in passing your previous room. Things will get harder from now on.",
            ["Clicking on the golden key will let you open a room, so use it wisely.",
                "What goes up, but never comes down?"]
        ],
        answer: "age"
    },

];

let currentRoom = 0;
let textStep = 0;
let inventory = [];
let playerAnswer = "";
let answers = [];
let Answer_to_the_Ultimate_Question_of_Life_the_Universe_and_Everything = 42;


/**
 * Description of Setup: 
*/

// setup loads 
async function setup() {
    doorOpeningSound = await loadSound('assets/sounds/open-door1.mp3');
    doorOpeningSound2 = await loadSound('assets/sounds/open-door2.mp3');
    doorClosedSound = await loadSound('assets/sounds/closed-door.mp3');
    keyPickSound = await loadSound('assets/sounds/key-pick.mp3');
    purpleKey = await loadImage('assets/images/purpleKey.png');
    doorOpenImg = await loadImage('assets/images/open.png');

    // automated image rendering for the rooms using a for loop
    for (const room of rooms) {
        room.img = await loadImage(room.bg);
        if (room.door) room.doorImg = await loadImage(room.door);
        if (room.openDoor) room.openDoorImg = await loadImage(room.openDoor);
        if (room.key) room.key.img = await loadImage(room.key.path);
        if (room.character) room.character.img = await loadImage(room.character.path);
        if (room.chest) {
            room.chest.img = await loadImage(room.chest.path);
            if (room.chest.openPath) room.chest.openImg = await loadImage(room.chest.openPath);
        }
    }

    createCanvas(5000, 5000);

    // converts sprite offsets from the center into absolute canvas positions.
    for (const room of rooms) {
        if (room.key) {
            room.key.x = width / 2 + room.key.x;
            room.key.y = height / 2 + room.key.y;
        }
        if (room.character) {
            room.character.x = width / 2 + room.character.x;
            room.character.y = height / 2 + room.character.y;
        }
        if (room.chest) {
            room.chest.x = width / 2 + room.chest.x;
            room.chest.y = height / 2 + room.chest.y;
        }
    }

    fill('white');
    textAlign(CENTER, CENTER);
    rectMode(CENTER);
    imageMode(CENTER);
    textSize(18);

    // checks the answer if the user presses the enter key
    document.getElementById("answer").addEventListener("keydown", e => {
        if (e.key === "Enter") checkAnswer(e.target.value);
    });
    goToRoom(0);
}

function goToRoom(index) {
    currentRoom = index;
    textStep = 0;
    doorOpen = false;
    let input = document.getElementById("answer");
    input.value = "";
    input.style.display = rooms[index].answer ? "" : "none";
}

function checkAnswer(value) {
    if (doorOpen) return;
    let room = rooms[currentRoom];
    if (!room.answer) return;
    playerAnswer = value.trim();
    if (!playerAnswer) return;
    answers.push(playerAnswer);
    // fixes case issues in answers from the last prototype
    let correct = playerAnswer.toLowerCase() === room.answer.toLowerCase();
    console.log(playerAnswer, correct);
    if (correct) openNextRoom();
}

function openNextRoom() {
    doorOpen = true;
    doorOpeningSound.play();
    setTimeout(() => { if (currentRoom + 1 < rooms.length) goToRoom(currentRoom + 1); }, 1000);
}

function isImageClicked(mx, my, x, y, w, h) {
    return mx > x - w / 2 && mx < x + w / 2 && my > y - h / 2 && my < y + h / 2;
}

function mousePressed() {
    if (doorOpen) return;
    let room = rooms[currentRoom];
    let key = room.key;

    for (let i = 0; i < inventory.length; i++) {
        if (isImageClicked(mouseX, mouseY, width / 2 - 550 + i * 110, height / 2 - 380, inventory[i].width || 100, inventory[i].height || 100)) {
            inventory.splice(i, 1);
            keyReady = true;
            return;
        }
    }

    // detects door clicking
    if (room.doorImg && isImageClicked(mouseX, mouseY, width / 2, height / 2 + Answer_to_the_Ultimate_Question_of_Life_the_Universe_and_Everything, room.doorImg.width * 0.8, room.doorImg.height * 0.8)) {
        if (keyReady) { keyReady = false; openNextRoom(); return; }
        doorClosedSound.play();
        // player has the room's key: triggers text change
        if (!key || inventory.includes(key)) textStep = Math.max(0, Math.min(1, room.texts.length - 1));
    }
    // if the image is clicked directly on the key
    else if (key && !inventory.includes(key) && isImageClicked(mouseX, mouseY, key.x, key.y, key.width, key.height)) {
        inventory.push(key);
        keyPickSound.play();
    }
    else if (room.chest && isImageClicked(mouseX, mouseY, room.chest.x, room.chest.y, room.chest.img.width, room.chest.img.height)) {
        if (keyReady && room.chest.openImg) {
            keyReady = false;
            room.chest.img = room.chest.openImg;
        } else {
            doorClosedSound.play();
        }
    }
}

function renderText(lines) {
    // spacing betweenb lines
    const lineHeight = 40;
    // turns lines into an array even if it's not in one
    if (typeof lines === "string") lines = [lines];

    // Where the text should be positioned (crrently, above the door)
    let doorH = rooms[currentRoom].doorImg ? rooms[currentRoom].doorImg.height : 0;
    let x = width / 2;
    let y = height / 2 + Answer_to_the_Ultimate_Question_of_Life_the_Universe_and_Everything - doorH * 0.4 - 155;
    let startY = y - (lines.length - 1) * lineHeight / 2;
    for (let i = 0; i < lines.length; i++) {
        text(lines[i], x, startY + i * lineHeight);
    }
}

// draw manages level drawing based on the current level variable.
function draw() {
    background("rgb(16, 16, 16)");
    let room = rooms[currentRoom];

    image(room.img, width / 2, height / 2, room.img.width * 0.8, room.img.height * 0.8);
    if (room.doorImg) {
        let door = doorOpen ? (room.openDoorImg || doorOpenImg) : room.doorImg;
        image(door, width / 2, height / 2 + Answer_to_the_Ultimate_Question_of_Life_the_Universe_and_Everything, door.width * 0.8, door.height * 0.8);
        // console.log(room);
    }
    if (room.key && !inventory.includes(room.key)) image(room.key.img, room.key.x, room.key.y);
    if (room.character) image(room.character.img, room.character.x, room.character.y);
    if (room.chest) image(room.chest.img, room.chest.x, room.chest.y);

    // for each function to display the inventory (if there are any items)
    inventory.forEach((item, i) => image(item.img, width / 2 - 550 + i * 110, height / 2 - 380));

    fill('white');
    if (room.texts[textStep]) renderText(room.texts[textStep]);
}
