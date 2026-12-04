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
        }
    }
    // if the image is clicked directly on the key
    else if (isImageClicked(mouseX, mouseY, key.x, key.y, key.width, key.height)) {
        placeObjInInventory(key);
        keyPickSound.play();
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
    text("Grab the key by clicking on it, put it in you inventory. It will allow you to open the door", window.width / 2, window.height / 2 + Answer_to_the_Ultimate_Question_of_Life_the_Universe_and_Everything - room1Door.height * 0.4 - 155);
}
