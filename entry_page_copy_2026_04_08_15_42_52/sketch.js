let bg;
let textX = 0;
let y = 0;
let font;
let fontSize = 100;
let displayText = "what do you look like?";
let displayTextTwo = "click my face";
var button; 

function preload(){
  //load background image
  bg = loadImage('texture.jpeg');
  //load font
  font = loadFont('NeueHaasDisplayBlackItalic.ttf');
}
function setup() {
  createCanvas(1000, 1500);
  textFont(font);
  textSize(fontSize);
  //create button
  button = createImg('Levels 1.png');
  button.position(280, 600);
  button.mousePressed(redirectPage1); //redirect when button is clicked

}

function draw() {
  background(bg);
  fill(0,0,0);
  //label for button
  text(displayTextTwo, 240, 1000);
  //moving text
  text(displayText, textX, 100);
  textSize(fontSize);
  //moving text / text origin
  textX = textX + 8;
  if(textX > width){
  textX = -1000

  }
  //scanner line
  stroke(0, 0, 0);
  line(0, y, width, y);

  y++;
  if (y > height) {
    y = 20;
  }
}

//change text with mouse pressed
function mousePressed(){
  displayText = "do you even know?";
}
//go back to og text
function mouseReleased(){
  displayText = "what do you look like?";
}
//redirect to other sketch
function redirectPage1(){
  window.location.href = 
    'https://editor.p5js.org/ebarn303/full/di3DqUXfA';
}