// *

// The Game Project

// Week 3

// Game interaction

// */


var gameChar_x;
var gameChar_y;
var floorPos_y;
var isFalling;
var isLeft;
var isPlummeting;
var isRight;
var canyon;
var cameraPosX
var mountainPos_x;
var mountainPos_y;
var cloudPos_x;
var cloudPos_y;
var collectables;
var tree_x;
var treePos_y;

function setup()
{
	createCanvas(1024, 576);
	floorPos_y = height * 3/4;
	gameChar_x = width/2;
	gameChar_y = floorPos_y;
    mountainPos_x=500;
    mountainPos_y = 256;
	cloudPos_x = [ 120,500,900,1300,2000,-100,-500,-1000,-1500];
	cloudPos_y =50;

    tree_x=[500,700,900,1200,1400,1600,1800,2000,2200,2400,2600,2800,3000];
    treePos_y=100;
	isLeft = false;
	isFalling = false;
	isPlummeting = false;
	isRight = false;

	canyon=
		{
			x_pos:200,
			y_pos: floorPos_y,
			width:50
		}
    

    cameraPosX=0;
	collectables=[];
	for (let i =0;i < 8;i++){
		collectables.push({x_pos: round(random (-2000,2000),2)+i*100,
			y_pos:round(random (floorPos_y-50,300),2),
			isFound:false
		});
	}
}

function draw()
{

	///////////DRAWING CODE//////////
//fill the sky blue
	background(100,155,255); 

//draw some green ground
	noStroke();
	fill(0,155,0);
	rect(0, floorPos_y, width, height - floorPos_y); 
//camera
	cameraPosX=gameChar_x-width/2;
    push();
    translate (-cameraPosX,0)
	
//canyon interaction
    if(isPlummeting == true)
    {
        gameChar_y+=20;
    }
// canyon
	fill(100,200,250);
	noStroke();
    
    rect(canyon.x_pos,canyon.y_pos,canyon.width,height,3);

//cloud 
	for(let i=0; i< cloudPos_x.length;i++)
	{
    fill(255);
	ellipse(cloudPos_x[i],cloudPos_y,70,70);
    ellipse(cloudPos_x[i]+60,cloudPos_y,100,90);
	ellipse(cloudPos_x[i]+100,cloudPos_y,70,70);
	
	}
    //mountain
    fill(0)
	triangle(mountainPos_x,mountainPos_y,mountainPos_x-50,mountainPos_y+184,mountainPos_x+25,mountainPos_y+184)
	fill(0)
	triangle(mountainPos_x+24,mountainPos_y+179,mountainPos_x+100,mountainPos_y-45,mountainPos_x+150,mountainPos_y+ 179)

    //drawing tree
	for (let k=0;k<tree_x.length;k++)

    {fill("chocolate")
	rect(tree_x[k]+300,treePos_y+232,50,100)

	fill("green")
    triangle(tree_x[k]+325,treePos_y+132,tree_x[k]+275,treePos_y+232,tree_x[k]+375,treePos_y+232); 

	fill("green")
	triangle(tree_x[k]+325,treePos_y-25,tree_x[k]+275,treePos_y+145,tree_x[k]+375,treePos_y+145);
    }
    //collectible draw
	 for(let i =0; i< collectables.length;i++)
		{
		if(collectables[i].isFound== false)
		{
	
			fill(200,190,165);
	 		ellipse(collectables[i].x_pos,collectables[i].y_pos,40,50);
		}
	}

	
	for(let i=0;i<collectables.length;i++)//collectible interaction
		{
		if(dist(gameChar_x,gameChar_y,collectables[i].x_pos,collectables[i].y_pos)<40)
			{
				
				collectables[i].isFound=true;
			}
		}


	//the game character
	if(isLeft && isFalling)
	{
		// add your jumping-left code
		fill(255, 0, 0);
		triangle(gameChar_x, gameChar_y - 77, gameChar_x - 26, gameChar_y - 15, gameChar_x + 25, gameChar_y - 15);
		fill(255);
		ellipse(gameChar_x - 10, gameChar_y - 32, 15, 15);
		ellipse(gameChar_x + 10, gameChar_y - 32, 15, 15);
		fill(0);
		ellipse(gameChar_x - 15, gameChar_y - 32, 5, 5);
		ellipse(gameChar_x + 5, gameChar_y - 32, 5, 5);
	}
	else if(isRight && isFalling)
	{
		// add your jumping-right code
		fill(255,0,0);
		triangle(gameChar_x, gameChar_y - 77, gameChar_x - 26, gameChar_y - 15, gameChar_x + 25, gameChar_y - 15);
		fill(255);
		ellipse(gameChar_x - 10, gameChar_y - 32, 15, 15);
		ellipse(gameChar_x + 10, gameChar_y - 32, 15, 15);
		fill(0);
		ellipse(gameChar_x - 15, gameChar_y - 32, 5, 5);
		ellipse(gameChar_x + 5, gameChar_y - 32, 5, 5);
	}
	else if(isLeft)
	{
		// add your walking left code
		fill(255,0,0);
		triangle(gameChar_x, gameChar_y -77, gameChar_x -26, gameChar_y -15, gameChar_x +25, gameChar_y -15);
		rect(gameChar_x -20, gameChar_y -15, 15, 15);
		rect(gameChar_x, gameChar_y -15, 15, 15);
		fill(255);
		ellipse(gameChar_x -10, gameChar_y -32, 15, 15);
		ellipse(gameChar_x +10, gameChar_y -32, 15, 15);
		fill(0);
		ellipse(gameChar_x -15, gameChar_y -32, 5, 5);
		ellipse(gameChar_x +5, gameChar_y -32, 5, 5);
			}
	else if(isRight)
	{
		// add your walking right code
		fill(255, 0, 0);
		triangle(gameChar_x, gameChar_y -77, gameChar_x -26, gameChar_y -15, gameChar_x +25, gameChar_y -15);
		rect(gameChar_x -20, gameChar_y -15, 15, 15);
		rect(gameChar_x, gameChar_y -15, 15, 15);
		fill(255);
		ellipse(gameChar_x -10, gameChar_y -32, 15, 15);
		ellipse(gameChar_x +10, gameChar_y -32, 15, 15);
		fill(0);
		ellipse(gameChar_x -5, gameChar_y -32, 5, 5);
		ellipse(gameChar_x +15, gameChar_y -32, 5, 5);

	}
	else if(isFalling || isPlummeting)
	{
		// add your jumping facing forwards code
		fill(255,0,0);
		triangle(gameChar_x,gameChar_y-77,gameChar_x-26,gameChar_y-15,gameChar_x+25,gameChar_y-15);
		fill(255);
		ellipse(gameChar_x-10,gameChar_y -32,15,15);
		ellipse(gameChar_x+10,gameChar_y -32,15,15);
		fill(0);
		ellipse(gameChar_x-10,gameChar_y -32,5,5);
		ellipse(gameChar_x+10,gameChar_y -32,5,5);	
	}
	else
	{
		// add your standing front facing code
		fill(255,0,0);
		triangle(gameChar_x,gameChar_y-77,gameChar_x-26,gameChar_y-15,gameChar_x+25,gameChar_y-15);
		rect(gameChar_x-20,gameChar_y-15,15,15);
		rect(gameChar_x,gameChar_y-15,15,15);
		fill(255);
		ellipse(gameChar_x-10,gameChar_y -32,15,15);
		ellipse(gameChar_x+10,gameChar_y-32,15,15);
		fill(0);
		ellipse(gameChar_x-10,gameChar_y -32,5,5);
		ellipse(gameChar_x+10,gameChar_y -32,5,5);
        
	}
    pop();
	///////////INTERACTION CODE//////////
	//Put conditional statements to move the game character below here
	 if(isLeft == true)
        {
            gameChar_x -= 5;
        }
    if(isRight == true)
        {
            gameChar_x +=5;
        }
    if(gameChar_y<floorPos_y)
        {
            isFalling = true;
            gameChar_y+=5;
        }
    else
        {
            isFalling  = false;
        }
    
    //falling down the canyon
    if((gameChar_x >= canyon.x_pos) && (gameChar_x <=canyon.x_pos + canyon.width) && (gameChar_y==floorPos_y))  
        {
            isPlummeting = true;
        }

	}

function keyPressed()
{
	if(isPlummeting == false)                         //freezing controls
    {                                                
		if (keyCode == 65  || key == "ArrowLeft" ) 
		{
			isLeft = true;
		}
		if (keyCode == 68 || key == "ArrowRight" )
		{
			isRight= true;
		}
		if((keyCode == 87 || key == "ArrowUp")&&(gameChar_y == floorPos_y)) //jumping
		{ 
			gameChar_y-=130;
		}
    }
    
}

function keyReleased()
{
	if (keyCode == 65  || key == "ArrowLeft" ) 
		{
			isLeft = false;
		}
		if (keyCode == 68 || key == "ArrowRight")
		{
			isRight= false;
		}
}
