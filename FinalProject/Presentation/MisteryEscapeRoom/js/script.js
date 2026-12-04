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
let room1;
let room1Door;
let room1DoorOpen;
let currentTextNumber = 0;
let inventory = [];
let texts = {
    room1: ["Grab the key by clicking on it, put it in you inventory.It will allow you to open the door",
        ["You really though it was going to be that easy? No. Life is not all sunshine and rainbows.",
            "Unlock the door by answering this riddle:",
            "What is the answer to the ultimate question of life, the universe, and everything?"
        ]
    ]
}
let currentText = texts.room1[currentTextNumber];
let key = {
    name: "firstRoomKey",
    x: 0,
    y: 0,
    width: 100,
    height: 100,
    path: 'assets/images/key.png'
};
let keyImg;
let purpleKey;

let doorOpen = false;
let playerAnswer = "";
let answers = [];
let correctAnswer = "42";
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

    room1 = await loadImage('assets/images/Room1-img.png');
    room1Door = await loadImage('assets/images/Room1-door.png');
    room1DoorOpen = await loadImage('assets/images/open.png');
    keyImg = await loadImage(key.path);
    purpleKey = await loadImage('assets/images/purpleKey.png');

    
    createCanvas(5000, 5000);
    key.x = width / 2 - 500;
    key.y = height / 2 + 120;

    fill('white');
    textAlign(CENTER, CENTER);
    rectMode(CENTER);
    imageMode(CENTER);
    textSize(18);

    document.getElementById("answer").addEventListener("keydown", e => {
        if (e.key === "Enter") checkAnswer(e.target.value);
    });
}

function checkAnswer(value) {
    playerAnswer = value.trim();
    if (!playerAnswer) return;
    answers.push(playerAnswer);
    // fixes case issues in answers from the last prototype
    let correct = playerAnswer.toLowerCase() === correctAnswer.toLowerCase();
    console.log(playerAnswer, correct);
    if (correct) {
        doorOpen = true;
        doorOpeningSound.play();

        // resets input value for the next room
        document.getElementById("answer").value = "";
    }
}

function isImageClicked(mx, my, x, y, w, h) {
    return mx > x - w / 2 && mx < x + w / 2 && my > y - h / 2 && my < y + h / 2;
}

function placeObjInInventory(object) {
    object.x = width/2 - 550;
    object.y = height/2 - 380;
}

function mousePressed() {
    if (doorOpen) return;

    let doorX = window.width / 2;
    let doorY = window.height / 2 + Answer_to_the_Ultimate_Question_of_Life_the_Universe_and_Everything;
    let doorW = room1Door.width * 0.8;
    let doorH = room1Door.height * 0.8;

    if (isImageClicked(mouseX, mouseY, doorX, doorY, doorW, doorH)) {
        if (doorOpen) {
            doorOpeningSound.play();
        } else {
            doorClosedSound.play();
            if (inventory.includes("firstRoomKey")) {
                // player has picked up his first key
                // triggers text change
                currentTextNumber++;
            }
        }
    }
    // if the image is clicked directly on the key
    else if (isImageClicked(mouseX, mouseY, key.x, key.y, key.width, key.height)) {
        placeObjInInventory(key);
        inventory.push(key.name);
        keyPickSound.play();
    }
}

function renderText(lines) {
    // spacing betweenb lines
    const lineHeight = 40;
    // turns lines into an array even if it's not in one
    if (typeof lines === "string") lines = [lines];

    // Where the text should be positioned (crrently, above the door)
    let x = window.width / 2;
    let y = window.height / 2 + Answer_to_the_Ultimate_Question_of_Life_the_Universe_and_Everything - room1Door.height * 0.4 - 155;
    let startY = y - (lines.length - 1) * lineHeight / 2;
    for (let i = 0; i < lines.length; i++) {
        text(lines[i], x, startY + i * lineHeight);
    }
}

// draw manages level drawing based on the current level variable.
function draw() {
    background("rgb(16, 16, 16)");
    // draws the room
    image(room1, window.width / 2, window.height / 2, room1.width * 0.8, room1.height * 0.8);
    let door = doorOpen ? room1DoorOpen : room1Door;
    image(door, window.width / 2, window.height / 2 + Answer_to_the_Ultimate_Question_of_Life_the_Universe_and_Everything, door.width * 0.8, door.height * 0.8);
    image(keyImg, key.x, key.y);
    fill('white');
    renderText(texts.room1[currentTextNumber]);
}
