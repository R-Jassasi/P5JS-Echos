var cnv;

let wave_1 = [];
let wave_2 = [];
let wave_3 = [];
let wave_4 = [];
let wave_5 = [];
let wave_6 = [];
let wave_7 = [];
let wave_8 = [];

let nums =100;
let noiseScale =500;

let start = 1;
let end = 800;
let padding = 50;

//colour
let dark = "#272729";
let wine = "#723836";
let brown = "#A64541";
let red ="#E83429";
let terra= "#D478690";
let shadow = "#BDA9AE";
let sky="#66D7F5";
let lilac = "#A18997";

//let all = ["#272729",'#723836',"#A64541","#E83429","#D478690","#BDA9AE","#66D7F5","#A18997"];
//let randAll;

let slider;
var song;








function setup() {
  createCanvas(800,800);


  //song = createAudio('echoes.mp3');
  //song.autoplay(true);

  //song = loadSound('echoes.mp3', loaded);
  //song.play();


  frameRate(60);
  background(0,240);

  //slider = createSlider(0,1,.5,0.01);
  //slider.position(400,780);
  //slider.style('width','100px');


  for (let i = 0; i < nums; i++){
    wave_1[i] = new WAVE(random(start,end),random(start,end));
    wave_2[i] = new WAVE(random(start,end),random(start,end));
    wave_3[i] = new WAVE(random(start,end),random(start,end));
    wave_4[i] = new WAVE(random(start,end),random(start,end));
    wave_5[i] = new WAVE(random(start,end),random(start,end));
    wave_6[i] = new WAVE(random(start,end),random(start,end));
    wave_7[i] = new WAVE(random(start,end),random(start,end));
    wave_8[i] = new WAVE(random(start,end),random(start,end));
  }

 // randAll = floor(random(all.length));
}




function draw() {
  smooth();
  noStroke();
  for (let i = 0; i < nums; i++){
    let radius = map(i,0,nums,0.5,1);

    fill(dark);
    wave_1[i].move();
    wave_1[i].display(radius);
    wave_1[i].checkEdge();

    fill(wine);
    wave_2[i].move();
    wave_2[i].display(radius);
    wave_2[i].checkEdge();

    fill(brown);
    wave_3[i].move();
    wave_3[i].display(radius);
    wave_3[i].checkEdge();

    fill(red);
    wave_4[i].move();
    wave_4[i].display(radius);
    wave_4[i].checkEdge();

    fill(terra);
    wave_5[i].move();
    wave_5[i].display(radius);
    wave_5[i].checkEdge();

    fill(shadow);
    wave_6[i].move();
    wave_6[i].display(radius);
    wave_6[i].checkEdge();

    fill(sky);
    wave_7[i].move();
    wave_7[i].display(radius);
    wave_7[i].checkEdge();

    fill(lilac);
    wave_8[i].move();
    wave_8[i].display(radius);
    wave_8[i].checkEdge();

  }

}





function display(r){
}

function checkEdge(){
}

function move(){
}

class WAVE{
  constructor(x,y){
    this.dir = createVector(0,0);
    this.vel= createVector (0,0);
    this.pos = createVector (x,y);
    this.speed = 0.2; 
  }

  move(){
    let angle = noise(this.pos.x/noiseScale, this.pos.y/noiseScale)*TWO_PI*noiseScale;
    this.dir.x = cos(angle);
    this.dir.y = sin(angle);
    this.vel = this.dir.copy();
    this.vel.mult(this.speed);
    this.pos.add(this.vel);
  }

  checkEdge(){
    if(this.pos.x > width-padding || this.pos.x < padding || this.pos.y > height-padding || this.pos.y < padding){
      this.pos.x = random (50,width);
      this.pos.y = random(50,height);
    }
  }

  display(r){
    ellipse(this.pos.x,this.pos.y, r,r);
  }
}

