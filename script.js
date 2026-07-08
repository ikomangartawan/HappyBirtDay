function openGift(){

document.getElementById("home").style.display="none";

document.getElementById("gallery").style.display="flex";

createPhotos();

createLove();

startFirework();

}

function createPhotos(){

const container=document.getElementById("photo-container");

let photos=[

"img/foto1.jpeg",
    "img/foto2.jpeg",
    "img/foto3.jpeg",
    "img/foto4.jpeg",
    "img/foto5.jpeg",
    "img/foto6.jpeg",
    "img/foto7.jpeg",
    "img/foto8.jpeg",
];

for(let i=0;i<50;i++){

let img=document.createElement("img");

img.src=photos[Math.floor(Math.random()*photos.length)];

img.className="photo";

img.style.left=Math.random()*100+"vw";

img.style.animationDuration=8+Math.random()*8+"s";

img.style.animationDelay=Math.random()*5+"s";

img.style.width=(120+Math.random()*120)+"px";

container.appendChild(img);

}

}

function createLove(){

const love=document.getElementById("love-container");

for(let i=0;i<120;i++){

let t=document.createElement("div");

t.className="love";

t.innerHTML="  LOVE YOU ";

t.style.left=Math.random()*100+"vw";

t.style.top=Math.random()*100+"vh";

t.style.fontSize=(20+Math.random()*25)+"px";

t.style.animationDelay=Math.random()*10+"s";

love.appendChild(t);

}

}

function startFirework(){

const container=document.getElementById("fireworks");

const fireworks=new Fireworks.default(container,{

autoresize:true,

opacity:0.6,

acceleration:1.05,

friction:0.97,

gravity:1.5,

particles:120,

traceLength:3,

traceSpeed:10,

explosion:8,

intensity:30,

flickering:50,

lineStyle:"round",

hue:{
min:0,
max:360
},

delay:{
min:20,
max:40
}

});

fireworks.start();

}

setTimeout(showLetter,15000);
function showLetter(){

document
.getElementById("letterOverlay")
.classList.add("show");

}

function closeLetter(){

document
.getElementById("letterOverlay")
.classList.remove("show");

}

const text = `Happy Birthday nyett

Thank you for always being beside me.

Maybe I can't promise a perfect life...

But I promise I'll always love you.

No matter what happens.

You are my favorite person.

I Love You nyett`;

let i = 0;

function typeWriter(){

    if(i < text.length){

        document.getElementById("typing").innerHTML += text.charAt(i);

        i++;

        setTimeout(typeWriter,40);

    }

}

function showLetter(){

    document.getElementById("letterOverlay").classList.add("show");

    typeWriter();

}

homeFirework();

function homeFirework(){

const container=document.getElementById("fireworks-home");

const fireworks=new Fireworks.default(container,{

autoresize:true,

opacity:0.7,

acceleration:1.04,

friction:0.95,

gravity:1.3,

particles:220,

explosion:12,

intensity:80,

traceLength:5,

traceSpeed:15,

flickering:70,

lineStyle:"round",

hue:{

min:0,
max:360

},

delay:{

min:12,
max:20

}

});

fireworks.start();

}

const heart = [

{x:0,y:-160},

{x:-60,y:-120},
{x:60,y:-120},

{x:-100,y:-50},
{x:100,y:-50},

{x:-130,y:40},
{x:130,y:40},

{x:-80,y:120},
{x:80,y:120},

{x:0,y:170}

];

function blowCandles() {

    // Padamkan lilin
    document.querySelectorAll(".candles span").forEach(c => {
        c.innerHTML = "";
    });

    // Sembunyikan surat
    document.getElementById("letterOverlay").style.display = "none";

    // Tampilkan ending
    document.getElementById("ending").style.display = "flex";
}

const ending = document.getElementById("ending");

const fireworks = new Fireworks.default(ending,{
    autoresize:true,
    opacity:0.8,
    particles:250,
    explosion:12,
    intensity:90
});

fireworks.start();