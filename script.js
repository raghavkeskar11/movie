const canvas = document.getElementById("snake");
const ctx = canvas.getContext("2d");
//creates canvas

const box = 32;

var snake = [];
//creates snake

snake[0] = {
    x: 9*box,
    y: 10*box
};
// sets starting position for snake
//snake[0] is the head

var food = {};
// sets random starting position for food
resetFoodPosition();

var dead = new Audio();
var eat = new Audio();
var direct = new Audio();

dead.src = "dead.mp3";
eat.src = "eat.mp3";
direct.src = "direct.mp3";

//sets audio

var score = 0;
//sets score

var dir;
//sets direction

// Use keydown event listener for smooth movement
document.addEventListener("keydown", direction);



function direction(event) {
if(event.keyCode == 37 && dir != "RIGHT") {
dir = "LEFT";
direct.play();
event.preventDefault();
} 
else if(event.keyCode == 38 && dir != "DOWN") {
dir = "UP";
direct.play();
event.preventDefault();
}
else if(event.keyCode == 39 && dir != "LEFT") {
dir = "RIGHT";
direct.play();
event.preventDefault();
} 
else if(event.keyCode == 40 && dir != "UP") {
dir = "DOWN";
direct.play();
event.preventDefault();
}
}


//if key is pressed, it would move in that corresponding direction unless if it is currently moving in the opposite direction

// eventDefault prevents the default behavior of the arrow keys (scrolling)

const ground = new Image();
ground.src = "ground.png";

//sets image for background

const foodIMG = new Image();
foodIMG.src = "food.png";
//sets image for food

function collision(head, array) {
    for(var i = 1; i < array.length; i++) { 
        if(head.x == array[i].x && head.y == array[i].y) {
            return true;
        }
    }
    return false;
}
//checks collision

function resetFoodPosition() {
    food = {
        x: Math.floor(Math.random() * 17 + 1) * box,
        y: Math.floor(Math.random() * 15 + 3) * box
    };
}

function draw(){
    ctx.drawImage(ground, 0, 0);
    if (document.getElementById("food-type").value == "image"){
    ctx.drawImage(foodIMG, food.x, food.y);
    }
    if (document.getElementById("food-type").value == "block"){
        ctx.fillStyle = "red";
        ctx.fillRect(food.x, food.y, box, box);
        // ctx.strokeStyle = "black";
        // ctx.strokeRect(food.x, food.y, box, box);
    }
    //draws images of ground and food

    

    ctx.fillStyle = "white";
    ctx.font = "45px Changa One";
    ctx.fillText(score, 2*box, 1.6*box);
    //sets display for score

    //  draws the snake
    if (document.getElementById("snake-type").value == "green"){
    for(let i = 0; i < snake.length; i++){
        ctx.fillStyle = (i == 0) ? "green" : "green"; // Different color for the head
        // Sets the fill color for the snake.
// The ternary operator (condition ? value_if_true : value_if_false) is used here.
// If the current snake segment's index 'i' is 0 (meaning it's the head),
// the color is "green". Otherwise, the color is still "green".
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
        ctx.strokeStyle = "red";
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
    }
}
 if (document.getElementById("snake-type").value == "red"){
    for(let i = 0; i < snake.length; i++){
        ctx.fillStyle = (i == 0) ? "red" : "red"; // Different color for the head
        // Sets the fill color for the snake.
// The ternary operator (condition ? value_if_true : value_if_false) is used here.
// If the current snake segment's index 'i' is 0 (meaning it's the head),
// the color is "green". Otherwise, the color is still "green".
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
        ctx.strokeStyle = "black";
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
    }
}
if (document.getElementById("snake-type").value == "black"){
    for(let i = 0; i < snake.length; i++){
        ctx.fillStyle = (i == 0) ? "black" : "black"; // Different color for the head
        // Sets the fill color for the snake.
// The ternary operator (condition ? value_if_true : value_if_false) is used here.
// If the current snake segment's index 'i' is 0 (meaning it's the head),
// the color is "green". Otherwise, the color is still "green".
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
        ctx.strokeStyle = "red";
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
    }
}
if (document.getElementById("snake-type").value == "gray"){
    for(let i = 0; i < snake.length; i++){
        ctx.fillStyle = (i == 0) ? "gray" : "gray"; // Different color for the head
        // Sets the fill color for the snake.
// The ternary operator (condition ? value_if_true : value_if_false) is used here.
// If the current snake segment's index 'i' is 0 (meaning it's the head),
// the color is "green". Otherwise, the color is still "green".
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
        ctx.strokeStyle = "purple";
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
    }
}
if (document.getElementById("snake-type").value == "rainbow"){
    var colors = ["red","orange","yellow","green","blue","purple"]
    var j = -1;



    for(let i = 0; i < snake.length; i++){
        
        j++;
        if (j > 5){
            j =0;
        }

        ctx.fillStyle = (i == 0) ? colors[j]: colors[j]; // Different color for the head
        // Sets the fill color for the snake.
// The ternary operator (condition ? value_if_true : value_if_false) is used here.
// If the current snake segment's index 'i' is 0 (meaning it's the head),
// the color is "green". Otherwise, the color is still "green".
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
        ctx.strokeStyle = "black";
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
    }
}

    // Get the current head position before moving
    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    // Check direction and update the new head's coordinates
    if(dir == "LEFT") {
        snakeX -= box;
    }
    if(dir == "UP") {
        snakeY -= box;
    }
    if(dir == "RIGHT") {
        snakeX += box;
    }
    if(dir == "DOWN") {
        snakeY += box;
    }

    // Create the new head
    let newHead = {
        x: snakeX,
        y: snakeY
    };

    // Check if the snake eats the food
    if (newHead.x == food.x && newHead.y == food.y){
        score++;
        eat.play();
        resetFoodPosition();
    } else {
        // If the snake doesn't eat, remove the tail
        snake.pop();
    }
    
    // Check for collisions and game over
    if (newHead.x < box || newHead.x > 17*box || newHead.y < 3*box || newHead.y > 17*box || collision(newHead, snake)){
        clearInterval(game);
        dead.play();

    } else {
        // Add the new head to the beginning of the snake array
        snake.unshift(newHead);
    }
}
if (document.getElementById("speed").value == "medium"){   
var game = setInterval(draw, 150);
}
if (document.getElementById("speed").value == "fast"){   
var game = setInterval(draw, 100);
}
if (document.getElementById("speed").value == "slow"){   
var game = setInterval(draw, 200);
}
//draw function called based on dropdown
