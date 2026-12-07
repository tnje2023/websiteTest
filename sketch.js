
let LuckyEmblems = [];
let LuckyEmblemNum = 5;
let DearlyBeloved

async function setup() {
  createCanvas(400, 400);
  DearlyBeloved = await
  loadSound("Kingdom Hearts II Music - Twilight Town (Roxas).mp3");
//make the emblems
  for (let i = 0; i < 5; i++) {
    let x, y;
    let overlapping = true;
//1k tries, no overlapping
    for (let k = 0; k < 1000 && overlapping; k++) {
      x = random(50, 350);
      y = random(50, 350);
      overlapping = false;
//If overlapping don't do it
      for (let j = 0; j < LuckyEmblems.length; j++) {
        let d = dist(x, y, LuckyEmblems[j].x, LuckyEmblems[j].y);

        if (d < 90) {
          overlapping = true;
          break;
        }
      }
    }
//Not overlapping good to go
    if (!overlapping) {
      LuckyEmblems.push(new LuckyEmblem(x, y));
    }
  }
}

function mousePressed(){
if (!DearlyBeloved.isPlaying()) {
    DearlyBeloved.play();
  }
}

function draw() {
  background(0);


  // Show all LuckyEmblems
   for (let i = 0; i < LuckyEmblems.length; i++) {
    LuckyEmblems[i].checkMouse();
    LuckyEmblems[i].showEmblem();
  }
}

class LuckyEmblem {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.headSize = 40;
    this.earSize = this.headSize * (3 / 5);
    this.radius = 40
  this.baseColor = color(0,0,0)
  this.currentColor = color(0,0,0);
  this.hoverColor = color(255,255,255);
  }

  showEmblem() {
    noStroke();
  fill(this.currentColor);

    // Head
    ellipse(this.x, this.y,  this.headSize);

    // Left ear
    ellipse(this.x - this.headSize * 0.55,this.y - this.headSize * 0.55, this.earSize);

    // Right ear
    ellipse(
      this.x + this.headSize * 0.55, this.y - this.headSize * 0.55,this.earSize);

  }
  checkMouse(){
  if(dist(mouseX,mouseY,this.x,this.y)<this.radius){
   this.currentColor = this.hoverColor;
 if (dist(mouseX, mouseY, this.x, this.y) < this.radius) {
    this.currentColor = this.hoverColor;
  }else{
    this.currentColor = this.baseColor;
  }
  }
  }
} 