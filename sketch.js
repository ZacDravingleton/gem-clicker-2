// Project Title dual clicker
// Your Name(s) Ari, Zachary's
// Date
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

// VARIABLES GO HERE
let p1X = 200;
let p1Y = 300;
let p2X = 600;
let p2Y = 300;
let p1Clicks = 0;
let p2Clicks = 0;
let p1ClickPower = 1;
let p2ClickPower = 1;
let p1UpgradeCost1 = 40;
let p2UpgradeCost1 = 40;
let p1UpgradeCost2 = 100;
let p2UpgradeCost2 = 100;
let p1AutoClick = 0;
let p2AutoClick = 0;
let p1Wait = 0;
let p2Wait = 0;
let winAmmount = 5000;
let playerWon = 0;
let gems;
let barb;
let gemXs = [];
let gemWait = 0;

function preload(){
  gems = loadImage('gems_tub.webp');
  barb = loadImage('barb.png');
}

function setup() {
  //This function get run once at the start of the program
  createCanvas(800, 500);
  background(240);
  // ellipseMode(CORNER);
  ellipseMode(CENTER);
  rectMode(CENTER);

  //Set the number of frames per second
  frameRate(30);
}
  
function draw() {
  if(playerWon != 0){
    fill(10,200,80);
    rect(400, 250, 1200, 500);
    textSize(50)
    fill(10,255,10)
    
    // gem spawn wait

    if (gemWait >= 50){
      gemXs.push(-100);
      gemWait = 0
    } else {
      gemWait += 1;
    }
    
    // win text
    
    if(playerWon == 1){
      text("Player 1 WINNSSSS", 170, 100);
      text("Player 1 is BLUE!!", 200, 450)
    } 
    else if (playerWon == 2) {
      text("Player 2 WINNSSSS", 170, 100);
      text("Player 2 is RED!!", 220, 450)
    }
    
    // images
    image(barb, 700, 400, 100, 100);
    image(barb, 0, 400, 100, 100);
    image(barb, 700, 0, 100, 100);
    image(barb, 0, 0, 100, 100);
    
    for(let i = 0; i < gemXs.length; i += 1){
      image(gems, gemXs[i], 200, 100, 100);
      gemXs[i] += 5;
    
      if(gemXs[i] > 900){
        gemXs.splice(i,i);
      }

    }

    print(gemXs);
  }
  
  if (playerWon == 0){
    background(50,155,55);
    fill(0);
    stroke('black');

    if(p1Clicks >= 5000){
      playerWon = 1;
    }
    if(p2Clicks >= 5000){
      playerWon = 2;
    }

    // auto click
    if(p1AutoClick > 0){
      if(p1Wait >= 30){
      p1Wait = 0;
      p1Clicks += p1AutoClick;
    } else {
      p1Wait += 1;
    }
    }

    if(p2AutoClick > 0){
      if(p2Wait >= 30){
        p2Wait = 0;
        p2Clicks += p2AutoClick;
      } else {
        p2Wait += 1;
      }
    }


    fill('black');
    // walls
    rect (400,90,10,225);
    rect (400,400,10,225);

    // player 1 button
    fill('limegreen');
    rect (250,120,80,80);

    // player 2 button
    rect (550,120,80,80);

    // player 1 upgs short for upgrade btw
    fill(10,100,200);
    rect (50,250,100,600);  
    // buttons
    fill('gold');
    rect (50,20,70,30);
    rect (50,80,70,30);
    //rect (50,140,70,30);
    //rect (50,200,70,30);

    // p1 text
    textSize(12)
    noStroke();
    fill('black')
    text('Click Power +1',10,55)
    text(' Auto Click +1',10,115)

    text("gems: " + p1Clicks, 120, 20);
    textSize(10)
    text("Cost: " + p1UpgradeCost1, 20,25)
    text("Cost: " + p1UpgradeCost2, 20, 85)

    //player 2 upgs short for upgrades btw
    stroke('black');
    fill (205,50,30)
    rect (750,250,100,600)
    //player 2 buttons
    fill ('gold');
    rect (750,20,70,30);
    rect (750,80,70,30);
    //rect (750,140,70,30);
    //rect (750,200,70,30);

    // p2 text
    textSize(12);
    noStroke();
    fill('black');
    text("gems: " + p2Clicks, 420, 20);
    text("Click Power +1",710,55);
    text('Auto Click +1',710,115)
    textSize(10);
    text("Cost: " + p2UpgradeCost1, 720, 25)
    text("Cost: " + p2UpgradeCost2,720, 85)
    //player cursors

    // player 1 cursor controls
    movePlayer1();
    // w = 87 a = 65 s = 83 d = 68

    //player 2 curor controls
    movePlayer2();
    // left arrow = 37 up arrow = 38 down arrow = 40 right arrow = 39

    drawCursors(22, 22, 100, 100, 0, 0);
  
    textSize(30);
    fill('white');
    text("GET 5000 GEMS FIRST TO WIN!", 163, 475)
  
  }
}

function keyReleased(){
  // main button
  if(keyCode == 32 && p1X > 210 && p1X < 290 && p1Y > 80 && p1Y < 160){
    p1Clicks += p1ClickPower;
  }
  // upgrade 1
  if(keyCode == 32 && p1X > 15 && p1X < 85 && p1Y > 5 && p1Y < 35 && p1Clicks >= p1UpgradeCost1){
    p1ClickPower += 1;
    p1Clicks -= p1UpgradeCost1;
    p1UpgradeCost1 += 20;
  }
  // upgrade 2
  if(keyCode == 32 && p1X > 15 && p1X < 85 && p1Y > 65 && p1Y < 95 && p1Clicks >= p1UpgradeCost2){
    p1AutoClick += 5;
    p1Clicks -= p1UpgradeCost2;
    p1UpgradeCost2 += 50;
  }
  
  // main button 2
  if(keyCode == 13 && p2X > 510 && p2X < 590 && p2Y > 80 && p2Y < 160){
    p2Clicks += p2ClickPower;
  }
  //upgrade 1
  if(keyCode == 13 && p2X > 715 && p2X < 785 && p2Y > 5 && p2Y < 35 && p2Clicks >= p2UpgradeCost1){
    p2ClickPower += 1;
    p2Clicks -= p2UpgradeCost1;
    p2UpgradeCost1 += 20;
  }
  // upgrade 2
  if(keyCode == 13 && p2X > 715 && p2X < 785 && p2Y > 65 && p2Y < 95 && p2Clicks >= p2UpgradeCost2){
    p2AutoClick += 5;
    p2Clicks -= p2UpgradeCost2;
    p2UpgradeCost2 += 50;
  }
}
function movePlayer1(){
  // its 5
  if(keyIsDown(87)){
    p1Y -= 10
  }
  if(keyIsDown(83)){
    p1Y += 10
  }
  if(keyIsDown(65)){
    p1X -= 10
  }
  if(keyIsDown(68) && p1X < 395){
    p1X += 10
  }
}

function movePlayer2(){
  if(keyIsDown(38)){
    p2Y -= 10
  }
  if(keyIsDown(40)){
    p2Y += 10
  }
  if(keyIsDown(37) && p2X > 405){
    p2X -= 10
  }
  if(keyIsDown(39)){
    p2X += 10
  }

}

function drawCursors(p1c1, p1c2, p1c3, p2c1, p2c2, p2c3){
  // player 1 cursor
  
  noFill();
  stroke(p1c1, p1c2, p1c3);
  ellipse(p1X, p1Y, 20, 20);
  line(p1X, p1Y + 15, p1X, p1Y - 15);  
  line(p1X + 15, p1Y, p1X - 15, p1Y);  

  // player 2 cursor

  stroke(p2c1, p2c2, p2c3);
  ellipse(p2X, p2Y, 20, 20);
  line(p2X, p2Y + 15, p2X, p2Y - 15);  
  line(p2X + 15, p2Y, p2X - 15, p2Y); 
}