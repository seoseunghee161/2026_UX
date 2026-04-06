let img_Banner;
let img_Green;
let img_Icon;
let img_Product;
let img_Textbox;
let img_UIBar1;
let img_UIBar2;
let state = 0;

function preload(){
  img_Banner = loadImage('Banner.png');
  img_Green = loadImage('Green.png');
  img_Icon = loadImage('Icon.png');
  img_Product = loadImage('Product.png');
  img_Textbox = loadImage('Textbox.png');
  img_UIBar1 = loadImage('UIBar1.png');
  img_UIBar2 = loadImage('UIBar2.png');
}

function setup() {
  createCanvas(393,852);
}

function draw() {
  background(255);
  image(img_UIBar1,0,0,393,128);
  image(img_Banner,0,128,393,284);
  image(img_Product,0,412,393,440);
  image(img_Icon,320,688,60,60);
  image(img_UIBar2,0,748,393,100);
}

function mouseClicked(){
  if(mouseX >= 320 && mouseX <= 380){
    if(mouseY >= 688 && mouseY <= 748){
      if(state == 0){
        state = 1;
       function draw(){
         image(img_Green,0,612,393,152);
       }
      }else if(state == 1){
        state = 0;
      }
    }
  }
}