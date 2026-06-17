//design of the snake : a snake out of grids that follows another grid
//condition 1: when the snake eats a grid, it gets longer in size
//condition 2: when the snake hit the wall, game ends
//condition 3: when snake eats itself, also game ends
//how to create a background?with which methods?
//how to locate the food and snake in the background?
//how to determine the size of the food grid and other grids?
//what is canvas? provides a means for drawing graphics via JS & HTML/animation, data vitualization
//<canvas> defines a bitmapped area in an HTML page/Bitmap, term for an image (photography, graphics, etc.) stored in the form of image points (pixels) arranged in a matrix or grid-like manner. The term refers to the description of the information of a pixel by one bit or several bits (binary digit).
// var canvas retrieves an HTML element with the id related to "board"nad saves the element 
var canvas = document.getElementById("board");
// getContext method returns an object with tools for drawing,we need it for color of the background/canvas. 2d is 2 dimensions (2d specifies that the drawing context should be for 2D graphics).
//the canvas variable holds a reference to the <canvas> element with the id "board", and the context variable holds a reference to the 2D drawing context associated with that canvas element.
var context = canvas.getContext("2d");
//we define variables x & y here. They represent the starting position of an object on the board. here, the Snake's starting position is at the top-left corner of the game board.
var x = 0; //top left corner of the background/rect
var y = 0;
//we define variables height & width here.They represent the dimensions of the board/canvas. here, our board is a square with a height and width of 400 pixels.
var height = 400;
var width = 400;
//we define variable 'snakesize" here.it represents the size (width and height) of the Snake's body which is 10 pixels wide and tall.
var snakesize = 20;
//this method  sets or returns the color, gradient, or pattern used to fill the drawing.here, it sets the fill style to "#00C7C7", which represents a shade of turquoise  color.
context.fillStyle = "#00C7C7";
//fillRect method draws a filled rectangle on the canvas. parameters x and y are the starting coordinates of the rectangle. width & height parameters specify the dimensions of the rectangle
context.fillRect(x,y,width,height);
//now we should do sth about snake and the food, size and position
//we define new variables for the snake's & food's position
var snake = [{//objects in array because when the snake eats food ,it gets more elements that we can save in this array. each object represents one element of the snake
	x: 200,
  //that snake always start from the middle of the canvas and doesn't change the place each time
  y: 200
  //that snake always start from the middle of the canvas and doesn't change the place each time
}];

var food = {
  x: 0,
  y: 0
};

var dx = 0;
var dy = 0;

function drawFood(){
	context.fillStyle = "red";
  // food.x = xPosition, food.y = yPosition, snakesize = width, snakesize = height
  context.fillRect(food.x,food.y,snakesize-1,snakesize-1);
}

function generateFood(){
	food.x = Math.floor(Math.random()*width/snakesize) * snakesize; //generates random numbers for the food in x axis.we divide and multiply in size of the snake because we want the food to move in 20 sizes
  food.y = Math.floor(Math.random()*height/snakesize) * snakesize;//generates random numbers for the food in y axis
}

generateFood();
drawFood();
//console.log('xPosition: ' + food.x, 'yPosition: ' + food.y);
//new function for having another cell as snake in green 
function drawSnake(){
	context.fillStyle = "green";
  //context.fillRect(snake[0].x += dx ,snake[0].y += dy,snakesize,snakesize);
  snake.forEach(element => {//for each is an array method, means that for each element of the snake do what is in the code block.
  	context.fillRect(element.x, element.y, snakesize-1, snakesize-1);
  });
  }
  
  function moveSnake(){
  	var head = {
    	x: snake[0].x +dx, // x & y are attributes of the object 'head'. '.x' is the x-coordinate the zero element of the snake.'dx & dy' are the movements/distance in x & y axis 
      y: snake[0].y +dy
    };
    snake.unshift(head); //unshift method for adding a new element to the begining of the snake array
    if(head.x === food.x && head.y === food.y) 
    	generateFood();
       else {
       	snake.pop()// pop method for removing the last element of the snake array
       }
  }
   // keep track of where snake has been. front of the array is always the head
  //snake.unshift({x: snake. x, y: snake.y});
  // remove cells as we move away from them
  //forEach-loop, array functions: push(), pop(), unshift()
/*function generateSnake(){
	snake.x = Math.floor(Math.random()*width/snakesize) * snakesize;
  snake.y = Math.floor(Math.random()*height/snakesize)* snakesize;
}
generateSnake();*/
drawSnake();
	//intervall function to repeatedly execute a given function at a specified interval (1s)
  //It takes two arguments: first one is the function to be executed, and the second one is the time interval (in milliseconds) between each execution.
  var intervall = setInterval(gameLoop, 200);
function gameLoop(){ //the function that needs to be executed
	context.clearRect(0,0, width, height) //clear the canvas
	context.fillStyle = "#00C7C7";//choose the colorof canvas again
  context.fillRect(x,y,width,height);//fill the canvas again
  drawFood();
  moveSnake();
  drawSnake();
  checkCollision();
  //if snake.position equals wall.position
  //if snake.position equals food.position then log a info food can be eaten and regenerate // create a new function for that
}
//we need to give direction and position to the snake's movements. we need four arrow keys of the keyboard for this to control the movements. for this we need key codes. ArrowLeft=37, ArrowUp=38,ArrowRight=39,arrowDown=40
//this method attaches an event handler to the specified element. it has 2 parameters:'keydown'& 'function'. why keydown? because with keydown we can control the arrow keys for the movements of the snake
document.addEventListener("keydown", function(e){//document represents the html file, this js code was excuted from. addEventListener generates an EventListener & starts it. in this case listens to all events of the type keydown. e is event object. 
if(e.keyCode === 39){ // if statement for movement to right
  dx = snakesize;// movement of the snake in the x axis
  dy = 0;
  }
  if(e.keyCode === 38){ // up
  dy = -snakesize;//negative movement of the snake in the y axis
  dx = 0;
  }
  if(e.keyCode === 37){ // left
  dx = -snakesize;//negative movement of the snake in the x axis
  dy = 0;
  }
  if(e.keyCode === 40){ // down
  dy = snakesize;//movement of the snake in the y axis
  dx = 0;
  }
});

function checkCollision () { //to check the collision/overlapping the food & snake, if they overlap then generate new food
for (let i = 1; i < snake.length; i++) {//i is integer.

console.log(i);
        
        if (snake[0].x === snake[i].x && snake[0].y === snake[i].y) {
            console.log("snakecollision with itself");
      console.log("Gameover");
      context.clearRect(0, 0, width, height);
      clearInterval(intervall);
     writeText(
         'Game over🥲💔', '50px Calibri','red',50, height / 2); 
  }
}

  if (snake[0].x < 0 || snake[0].x >= width || snake[0].y < 0 || snake[0].y >= height){//when snake hit the wall, clear the canvas, stop the interval & write the text 'Game over'
      console.log("Gameover");
      context.clearRect(0, 0, width, height);
      clearInterval(intervall);
     writeText(
         'Game over🥲💔', '50px Calibri','red',50, height / 2); 
  }
}
function writeText(text, font, color, x, y) {//what we need for writing the game over text
  context.font = font;
  context.fillStyle = color;
  context.fillText(text, x, y); 
}