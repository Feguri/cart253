# Mistery Escape room

Felipe Paiva

[View this project online](./index.html)

## Description

A distinct escape room game where you have to collect keys and solve puzzles to escape.

There are a few components on it that were very fun and interesting to code, solve and work on. My original idea remained unchanged: I loaded all the game assets as pngs (exported from adobe illustrator) and did so asynchronously in the set up function. I spent a lot of time on the art wrok for this project in illustrator, I mapped out a few rooms, drew the keys, chests, doors, and even the green goblin wizard character. Then it was time to put everything together in one program that works, in some ways, similar to the original escape room prototype. In other ways, it works in a completely different way.

```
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
    {...},
]
```

This is an example code part from my mistery room prototype. It shows how I set up the rooms: they're all objects in an array. The values inside of those ovbjects can contain different keys and values, such as `openDoor: 'assets/images/Room1-OpenDoor.png',`, basically all that is needed in order to render an object in a specific room. This change allowed me to better organize the different rooms in the code and easily add it into the game.

```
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
```

Then, The second part of this is rendering the images. In the example code above, I used a for loop to check if a room object has a certain item. If it does, it will render it using the "await" functionality in JavaScript.

```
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
```
Creating a helper function: In the example code above, I wanted to create a helper function to render the text properly above the doors. The problem that I had previously with p5 text is that there was no line break, so I created a "helper" function that takes in the lines from the rooms object and renders it in a loop. There might have been an easier and simpler solution for line breaks, but I also kinda wanted to test out making functions just for the sake of helping other functions in the game.

## Attribution

> - This project uses [p5.js](https://p5js.org).

## License

> This project is licensed under a Creative Commons Attribution ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.en)) license with the exception of libraries and other components with their own licenses.