/**
 * Mistery Escape Room
 * Felipe Paiva
 * 
 * In this game, you are tasked to escape a room by solving a series of mini puzzles
 */
"use strict";
let doorOpeningSound;
let doorOpeningSound2;
let room1;
let room1Door;
let Answer_to_the_Ultimate_Question_of_Life_the_Universe_and_Everything = 42;


/**
 * Description of Setup: 
*/

// setup loads 
async function setup() {
    doorOpeningSound = await loadSound('assets/sounds/open-door1.mp3');
    doorOpeningSound2 = await loadSound('assets/sounds/open-door2.mp3');
    room1 = await loadImage('assets/images/Room1-img.png');
    room1Door = await loadImage('assets/images/Room1-door.png');
    
    createCanvas(5000, 5000);

    fill('white');
    textAlign(CENTER, CENTER);
    rectMode(CENTER);
    imageMode(CENTER);
    textSize(18);
}

function isImageClicked(mx, my, x, y, w, h) {
    return mx > x && mx < x + w && my > y && my < y + h;
}

function mousePressed() {
    let doorX = window.width / 2;
    let doorY = window.height / 2 + Answer_to_the_Ultimate_Question_of_Life_the_Universe_and_Everything;
    let doorW = room1Door.width * 0.8;
    let doorH = room1Door.height * 0.8;

    if (isImageClicked(mouseX, mouseY, doorX, doorY, doorW, doorH)) {
        doorOpeningSound.play();
        console.log("Door clicked!");
    }
}

// draw manages level drawing based on the current level variable.
function draw() {
    background("rgb(16, 16, 16)")
    // draws the room
    image(room1, window.width / 2, window.height / 2, room1.width * 0.8, room1.height * 0.8);
    image(room1Door, window.width / 2, window.height / 2 + Answer_to_the_Ultimate_Question_of_Life_the_Universe_and_Everything, room1Door.width * 0.8, room1Door.height * 0.8);
}