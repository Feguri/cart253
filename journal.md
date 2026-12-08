# Reflective Journal

## Entry 1 - 2026/09/09

This is the first entry of my Journal. Making a website with Markdown using Github was a new experience to me, even though I have a lot of GitHub Experience dating back to 2021. I usually just kind of ignore the README.md and focus entirely in the code, which now as I reflect on it might not be the best approach. A good README.md can make a difference in how your code is interpreted and even in how it stands out. There is nothing for me here that is particularly difficult to understand, as I get most of the concepts from previous experiences. I hope the future audience for my work will be impressed by it and inspired, because right now I'm the one who is inspired by all the talented designers out there. I want to become one of them, and to inspire, not just be inspired.

My aspirations: I hope to get good in 3D art and development, I have lots of ideas and I'm starting to work on some of them right now. A recent personal project of mine includes turning extinct flora species from the Devonian period into 3D models that are optimized for game use for Unreal Engine or Unity. This is an example:

### Artist's interpretation of extinct Pseudosporchnus, from around 360 million years ago:

![Pseudosporchnus](./Images/Pseudosporochnus.webp)

### My 3D model based on the illustration:

![Pseudosporchnus 3D](./Images/PseudoRender.png)

## Entry 2 - 2026/09/24

This entry is a reflection of my activity for the Week 2 activities. I will be including a screenshot *below this entry* of my favorite image that I created using one of my prototypes. 

First, I started with the representational prototype which is of an orange cat. Orange cats are supposed to have only one or 2 braincells so It will definetly not take not a lot of brain power to make one (that was my logic).

Then, I moved on to the Abstract prototype. What you may see in there are not triangles. I hate p5 triangles so much that I, instead, made ones using thousands of squares and for loops :) very efficient

Finally, I made the really weird prototype. I wanted people to think: huh, that's a weird... thing... in the internet. And I gotta say, it is weird indeed. It makes no sense and may or may not cause seizures :P

![Screenshot of my Really weird prototype](./Images/Really%20Weird%20prototype%20Screenshot.png)

## Entry 3 - 2026/09/30

The variables prototypes. One thing that I learned from this week was that I can't spend too much time and focus in one prototype (Prototype 1) and neglect the others. It is still hard for me to put equal effort into all of them. It sorta goes like this "Let's go! let's do it! I will do x, y, z, with this prototype and it will have this awesome feature." And by the 2nd and 3rd prototypes have exhausted all my creative energy. I am proud though, of what I managed to achieve with the first prototype. It took some studying with math stuff I hadn't heard of since high school to pull that off.

I think a good plan is to *plan*. Plan how the three prototypes are going to look like and work *prior to* starting to work on them, so hopefully I will have a more structured and balanced workflow for them.

## Entry 4 - 2026/10/06 - Conditional prototypes

This entry talks about my journey through the conditional prototypes. This time, I have created three separate ideas prior to starting the code. Initially, the first prototype was just going to be a bouncing ball around a square, and when it hit an edge it would change color. However, a mistake led me to make something where it "draws" the circles and never erases them, and with a beautiful color palette I have created a real-time active art making tool by an algorithm. I implemented the idea of "seeds" into the code, radomly generating one which dictates the x and y speeds of the ball. It would go from an x and y value between -20 and 20, for true directional randomness. I also used my prior knowledge of HTML forms to add input buttons so that users can try their own custom seeds into the program.

For the second conditional prototype, I originally had the idea of a "guess the number" type of game where the computer would generate a random number and the user has to guess it by getting "hot" or "cold". In the end, I changed that idea slightly and ended up making a game where you have to press the spacebar at exactly the number 100 to go to the next level. I used keystroke listeners for this one, and the framerate speed increases with each level.

For the third prototype, I had the idea to make a functioning traffic light with the click of a mouse. It sounds like a very simple and easy idea, but coding it told otherwise. I was expecting it to be easy, but it surprisingly took many if statements, objects, and draw functions to arrive in a perfect, mouse-controlled street light. Idea to add to it later: some traffic that responds to the light in the street light, and you have to control it.

Overall, I had a lot of fun making these prototypes, especially the first and last ones. I learned some things, and I'm slowly getting used to coding and thinking with my brain for once.

## Entry 5 - 2026/10/15 - Event Prototypes

This was a really fun one to make, all three of them! Since I had two weeks to work on them, I put a little more effort into doing something more enjoyable.

I first started with the first Gesture Painter prototype. Making it was an interesting code exploration. I started by making the balls larger the faster you moved your mouse. Accomplishing that was the trickiest part, because it is not initially super obvious how you can do it. I eventually realized that I can use the previous x position value and see how huge that gap is to determine the speed. If the gap is small, the mouse is probably moving at a slow speed. But if there is a big gap, it probably means the mouse was moving so fast that the position had a gap. I used this to my advantage. Unfortunately, I only did it for the x value though, so if you move up and down this effect won't take place.

Then, I moved on into coding the third prototype. This was the most fun. It took a while for me to figure out the sound ... apparently I had to use async and await in the setup function. Other than that, the trickiest part was coming up with vertex positions so I can draw an open door, and having it animate for a few seconds before going to the next level.

Finally, for the second prototype, I illustrated a little cat character in illustrator as well as different expressions for him. In this prototype, I made him sleep for 30 seconds and be awake for 30 seconds as well. If you click on him, he gets annoyed. And if you do it while he is sleeping, his sleeping time will increase every time.

## Entry 6 - 2026/10/27 - Function Prototypes

Making these was really fun. I fell into the old habit again, putting a giant amount of effort in one program (the stars one) then realizing there is not much time left for the others. I will try to learn from this and write up more moderate prototype expectations for the next time.

With that being said, I had a lot of fun doing these. And it was part of the reason I kept wanting to spend time with them and perfect everything. I genuinely want to see the end result every time, these are games and things I *want* to interact with. 

The last prototype was the one that felt the most rushed, I really didn't have a lot of time to make it. It is still fun and quirky in its own way though, and still gave me some ideas for other projects.

Yeah, I'm a big fan of space, fortunes, randomness, loot, stats, and game-like stuff, and I got hooked into making these!

## Entry 7 - 2026/11/03 - Function Prototypes

### Making of the three prototypes: a journey.

The journey began at a home, a cozy home. I had a stict idea based on Pippin's feedback: create all those prototypes in a timely manner by making three very small, but functional prototypes instead of focusing on one for too long and gettin lost on time.
The adventure starts with a very simple solution for the first prototype: colors that change! and that's.. it. Not much. But it was functional and I was able to move on the the next prototype.

The second prototype in this journey was one that surprised me (and not the last one to surprise me). I wanted to make random objects fall from the top of the prototype, and it ended up looking like confeti. I don't know how to pronounce that word properly. Anyways, I made the confetti go back to the top at a random x position if it disappeared at the bottom. What surprised me is that it created a sort of parallax effect, almost making it feel and look 3D!

For the third prototype in this journey I wanted to create sort of like a worm thingy, and ended up creating a whole worm simulator. It was fun, I changed the colors of the background and the worm so that it looked as if you're under the dirt and the worm is eating the dirt and leaving sort of a trail behind it. 

I feel like all of these projects can be expanded into full games one way of another. One fun thing abut prototypes is that you can iterate through many different ideas, experiment, and eventually find something that's worthwile digging deeper into.

That is the end of the journey/adventure. I had a fun time doing it.

## Entry 8 - 2026/12/08 - Final entry. Reflections

This is my 8th and final entry of my journey in this course. Since I skipped the reflections journal entries while coding my prototype, I will make this final one big and interesting to compensate. Perhaps not as interesting as I think. There will be a little bit of everything in this journal entry: obviously my coding with the final prototype, how it works, how I came up with the code and the functions, but also some reflections about this course: what I've learned, what stuck with me, what made me a better artist and programmer. There's a lot of good stuff. And perhaps a little bit of my own personal journey throughout this course.

Let's start off by a review of my experience with this course. I have personally found the structure very unique and interesting. I've had many cegep lectures before, and three other university courses, and this one strikes me the most in an unique way. The reason why is because of the three-prototype method. Every week we had to complete challenges and then three prototypes that we came up on our own. This was somewhat challenging but very fun. it made me more creative and eager to test different things, instead of being stuck on one thing. It opens up more possibilities and it is personally a great way for me to learn, as I learn by doing. There was one point where it did feel a bit exhausting, and taking a week break felt like a relief. So balancing the prototype load is a good idea too, but it almost hit a sweet spot for me (in terms of being not too much, and not too little work). The help was great from bot Pippin and Michael throughout this course, and I loved being part of the course discord server, it brought the whole class together. Another pedagogical win was telling us to look around and see/test/give feedback to our peers' prototypes. It leads to conversations. Friendships. Connections. Ideas. It was excellent. Other classes did not have that, or even zero group/pairs work, where you don't even know half of the class until the end of the semester. So a great course overall, and I would love to see this structure in other courses of the Computation Arts program as well.

Now let's move on to my personal journey over the past couple of weeks: I focused a lot on other projects, and worked on my final prototype last. Perhaps I could've spent more time with it, and it could've been better, especially since I wasn't able to write any journal entries (I hadn't even started it properly until a week ago). So starting it earlier would've definetly been the right idea. I am glad I was able to finish it on time though, starting it this late was risky and it could've gone wrong. I enjoyed creating little bits of code, writing a commit for it and pushing it into my own site. It is a process I wasn't uset to before; I would not have the patience to write about the code I've just done. Same thing goes for the comments in the code and the readme files, I did not really appreciate or pay attention to them until this course. I have learned that they are very important, even though they are technically not part of the code. It makes everything looks neat,professional, intentional, and clean. Ready to be used, reused, and understood by another person or your future self. Great techniques learned in this course.

Finally, there is the code that I wrote. There are a few components on it that were very fun and interesting to code, solve and work on. My original idea remained unchanged: I loaded all the game assets as pngs (exported from adobe illustrator) and did so asynchronously in the set up function. I spent a lot of time on the art wrok for this project in illustrator, I mapped out a few rooms, drew the keys, chests, doors, and even the green goblin wizard character. Then it was time to put everything together in one program that works, in some ways, similar to the original escape room prototype. In other ways, it works in a completely different way.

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

To conclude this, coding the escape room was very fun. I loved coming up with new ideas and planning the entire game in adobe illustrator. It made me think of many possibilities that I want to take this game further, and eventually make an actual escape room game with actual tough and complex challenges. These ones were easy.

Thank you Pippin for being an awesome teacher and really caring about your students and your course. I had a lot of fun this semester with your course.

Felipe
