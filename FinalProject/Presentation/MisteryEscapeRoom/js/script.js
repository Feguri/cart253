/**
 * Mistery Escape Room
 * Felipe Paiva
 * 
 * In this game, you are tasked to escape a room by solving a series of mini puzzles. There are a few core mechanics in this game: you can open doors, answer inputs, grab keys and put them in your inventory, use them to open doors and chests. It covers all the basics, and as a prototype, it is complete.
 */

// Defining some global variables like the lives text, or the sounds.
"use strict";
let doorOpeningSound;
let doorOpeningSound2;
let doorClosedSound;
let keyPickSound;
let doorOpenImg;
let doorOpen = false;
let keyReady = null;
let lives;
let livesText;
let deathImg;
let gameOver = false;

// Each room: bg (required), door, openDoor (falls back to open.png), key, character, texts, answer.
// Sprite x/y are offsets from canvas center (0, 0 = center). Resolved in setup after createCanvas.
// new object with new variables as an item in the array means new room
let rooms = [
    {
        // First room: it presents the player with a golden key to pick up and put it in their inventory, and also presents them with the first challenge. It involves knowing about a popular number in geek culture: 42. The answer to everything.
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
        // Second room, a simpler one. It offers a riddle for the user.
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
        // This room is a bit different because of the green character guarding the door, and the puzzle is rather easy.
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
        // This room is very different from the others: it contains a chest and it is "openable" (there is probably a better term for this). Opening this chest with a golden key is the only way to escape the room, as you will need a purple key to open the door. Players that used their golden key before will have to restart the game.
        bg: 'assets/images/Room4-img.png',
        door: 'assets/images/Room4-door.png',
        openDoor: 'assets/images/Room4-OpenDoor.png',
        noKeySkip: true,
        chest: {
            path: 'assets/images/chest-closed.png',
            openPath: 'assets/images/chest-opened.png',
            x: 200,
            y: 100,
            reward: { name: "purpleKey", path: 'assets/images/purpleKey.png', width: 80, height: 80, x: 0, y: -45 }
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
        // This is the last room, with a somewhat tricky puzzle (i think ...)
        bg: 'assets/images/Room5-img.png',
        door: 'assets/images/Room5-door.png',
        openDoor: 'assets/images/Room5-OpenDoor.png',
        texts: [
            "Congratulations in passing your previous room. This is your last challenge.",
            ["Pronounced as one letter, And written with three, two letters there are, and two only in me.", "I’m double, I’m single, I’m black blue and gray, I’m read from both ends, and the same either way. What am I?"]
        ],
        answer: "eye"
    },
    {
        // This one loads the escape after you solve the puzzle for the last room. Text and answer are set to empty list an null respectively, so that there are no crashes or bugs.
        bg: 'assets/images/escape.png',
        texts: [],
        answer: null
    },
];

// more global variables, including the inventory list, the current room number, etx.
let currentRoom = 0;
let textStep = 0;
let inventory = [];
let playerAnswer = "";
let answers = [];
// If you get the reference, you will love it.
let Answer_to_the_Ultimate_Question_of_Life_the_Universe_and_Everything = 42;


/**
 * Description of Setup: This set up works in a few parts: first, it is an asynchronous setup, and it defines some global variables using await. We also keep track of the number of lives, and we run a few functions and loops in the function. It runs updateLivesText, has a for loop to load each key, door, chest or any other object in a room, it creates the canvas at a 5000x5000px scale, and there is another for loop to determine the real x and y positions of objects. it also adds an event listener to the input value if the user presses "enter", and it starts off by sending the player automatically into the first room with the goToRoom() function.
*/

// setup loads 
async function setup() {
    doorOpeningSound = await loadSound('assets/sounds/open-door1.mp3');
    doorOpeningSound2 = await loadSound('assets/sounds/open-door2.mp3');
    doorClosedSound = await loadSound('assets/sounds/closed-door.mp3');
    keyPickSound = await loadSound('assets/sounds/key-pick.mp3');
    doorOpenImg = await loadImage('assets/images/open.png');
    deathImg = await loadImage('assets/images/death.png');
    lives = 7;
    updateLivesText();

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
            if (room.chest.reward) room.chest.reward.img = await loadImage(room.chest.reward.path);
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
            if (room.chest.reward) {
                room.chest.reward.x = room.chest.x + room.chest.reward.x;
                room.chest.reward.y = room.chest.y + room.chest.reward.y;
            }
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

// This is the go to room function: it switches the player into a new room by index, resets the text step and door state, clears the answer input, and only shows the input if that room has an answer.
function goToRoom(index) {
    currentRoom = index;
    textStep = 0;
    doorOpen = false;
    let input = document.getElementById("answer");
    input.value = "";
    input.style.display = rooms[index].answer ? "" : "none";
}

// updates the lives of the player (in text only), same idea as the first input escape room prototype
function updateLivesText() {
    livesText = "";
    for (let i = 0; i < lives; i++) {
        livesText += " 🩶";
    }
}

// draws the lives text under the room so the player can always see how many hearts they have left
function drawLivesText() {
    fill('white');
    text(livesText, width / 2, height / 2 + 300);
}

// checks the player's typed answer against the current room's answer. Correct answers open the next room. Wrong answers remove a life, and reaching 0 lives loads the death screen.
function checkAnswer(value) {
    if (doorOpen || gameOver) return;
    let room = rooms[currentRoom];
    if (!room.answer) return;
    playerAnswer = value.trim();
    if (!playerAnswer) return;
    answers.push(playerAnswer);
    // fixes case issues in answers from the last prototype
    let correct = playerAnswer.toLowerCase() === room.answer.toLowerCase();
    console.log(playerAnswer, correct);
    if (correct) {
        openNextRoom();
    } else {
        lives--;
        updateLivesText();
        document.getElementById("answer").value = "";
        if (lives === 0) {
            gameOver = true;
            document.getElementById("answer").style.display = "none";
        }
    }
}

// plays the door opening sound, shows the open door for 1 second, then moves the player into the next room if one exists (animation!)
function openNextRoom() {
    doorOpen = true;
    doorOpeningSound.play();
    setTimeout(() => { if (currentRoom + 1 < rooms.length) goToRoom(currentRoom + 1); }, 1000);
}

// hitbox helper for centered images: returns true if the mouse is inside the image bounds
function isImageClicked(mx, my, x, y, w, h) {
    return mx > x - w / 2 && mx < x + w / 2 && my > y - h / 2 && my < y + h / 2;
}

// handles all click interactions: inventory keys, doors, world keys, chest rewards, and the chest itself
function mousePressed() {
    if (doorOpen || gameOver) return;
    let room = rooms[currentRoom];
    let key = room.key;

    // clicking a key in the inventory "uses" it: it disappears and becomes ready for a door or chest
    for (let i = 0; i < inventory.length; i++) {
        if (isImageClicked(mouseX, mouseY, width / 2 - 550 + i * 110, height / 2 - 380, inventory[i].width || 100, inventory[i].height || 100)) {
            keyReady = inventory[i].name;
            inventory[i].used = true;
            inventory.splice(i, 1);
            return;
        }
    }

    // detects door clicking: purple key opens room 4, golden key opens other rooms, otherwise the door stays locked and may advance the text
    if (room.doorImg && isImageClicked(mouseX, mouseY, width / 2, height / 2 + Answer_to_the_Ultimate_Question_of_Life_the_Universe_and_Everything, room.doorImg.width * 0.8, room.doorImg.height * 0.8)) {
        if (keyReady === "purpleKey" && room.noKeySkip) { keyReady = null; openNextRoom(); return; }
        if (keyReady && keyReady !== "purpleKey" && !room.noKeySkip) { keyReady = null; openNextRoom(); return; }
        doorClosedSound.play();
        // player has the room's key: triggers text change
        if (!key || inventory.includes(key)) textStep = Math.max(0, Math.min(1, room.texts.length - 1));
    }
    // if the image is clicked directly on the key
    else if (key && !inventory.includes(key) && isImageClicked(mouseX, mouseY, key.x, key.y, key.width, key.height)) {
        inventory.push(key);
        keyPickSound.play();
    }
    // clicking the purple key reward after the chest is open puts it in the inventory
    else if (room.chest?.open && room.chest.reward && !inventory.includes(room.chest.reward) && isImageClicked(mouseX, mouseY, room.chest.reward.x, room.chest.reward.y, room.chest.reward.width, room.chest.reward.height)) {
        inventory.push(room.chest.reward);
        keyPickSound.play();
    }
    // clicking the chest with a ready golden key opens it; otherwise it plays the locked sound
    else if (room.chest && isImageClicked(mouseX, mouseY, room.chest.x, room.chest.y, room.chest.img.width, room.chest.img.height)) {
        if (keyReady && keyReady !== "purpleKey" && room.chest.openImg && !room.chest.open) {
            keyReady = null;
            room.chest.open = true;
            room.chest.img = room.chest.openImg;
        } else {
            doorClosedSound.play();
        }
    }
}

// a little helper function that helps display texts on the screen. If the text is too big, I need to break it up into lines, so having an input of texts as an array helps it display as many lines as I can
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

// draw manages level drawing based on the current level variable. If the player is out of lives, it only shows the death background.
function draw() {
    background("rgb(16, 16, 16)");

    if (gameOver || lives === 0) {
        image(deathImg, width / 2, height / 2, deathImg.width * 0.8, deathImg.height * 0.8);
        return;
    }

    let room = rooms[currentRoom];

    image(room.img, width / 2, height / 2, room.img.width * 0.8, room.img.height * 0.8);
    if (room.doorImg) {
        let door = doorOpen ? (room.openDoorImg || doorOpenImg) : room.doorImg;
        image(door, width / 2, height / 2 + Answer_to_the_Ultimate_Question_of_Life_the_Universe_and_Everything, door.width * 0.8, door.height * 0.8);
    }
    if (room.key && !room.key.used && !inventory.includes(room.key)) image(room.key.img, room.key.x, room.key.y);
    if (room.character) image(room.character.img, room.character.x, room.character.y);
    if (room.chest) image(room.chest.img, room.chest.x, room.chest.y);
    if (room.chest?.open && room.chest.reward && !room.chest.reward.used && !inventory.includes(room.chest.reward)) image(room.chest.reward.img, room.chest.reward.x, room.chest.reward.y);

    // for each function to display the inventory (if there are any items)
    inventory.forEach((item, i) => image(item.img, width / 2 - 550 + i * 110, height / 2 - 380));

    fill('white');
    if (room.texts?.[textStep]) renderText(room.texts[textStep]);
    drawLivesText();
}
// The End. In case I don't see ya, good afternoon, good evening and good night!