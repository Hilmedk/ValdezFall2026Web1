let dogx = 0;


async function setup() {
  createCanvas(400, 400);

 evil = await loadImage("evildog.png");
   dog = await loadImage("doggy.png")
}

function draw() {
  background(220);
push()
 
  pop()

   for (let dogx = 0 ; dogx <=560 ; dogx +=100) {
  push()
  
 image(dog, dogx, 0,100,100)
    
    pop()
  } 

   for (let dogx = 0 ; dogx <=560 ; dogx +=100) {
  push()
  
 image(dog, dogx, 100,100,100)
    
    pop()
  } 

   for (let dogx = 0 ; dogx <=560 ; dogx +=100) {
  push()
  
 image(dog, dogx,200,100,100)
    
    pop()
  } 

   for (let dogx = 0 ; dogx <=200 ; dogx +=100) {
  push()
  
 image(dog, dogx, 300,100,100)
    
    pop()
  } 

   image(evil, 300, 300,100,100)
}