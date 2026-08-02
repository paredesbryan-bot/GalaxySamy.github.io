/*=========================================================
                PARTE 1
            CONFIGURACIÓN
=========================================================*/

//---------------------------------------------------------
// CANVAS
//---------------------------------------------------------

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");


//---------------------------------------------------------
// ELEMENTOS HTML
//---------------------------------------------------------

const portrait = document.getElementById("portrait");

const music = document.getElementById("music");

const message = document.getElementById("message");

const instructions =
    document.getElementById("instructions");

const memoryCard =
    document.getElementById("memoryCard");

const memoryImage =
    document.getElementById("memoryImage");

const memoryVideo =
    document.getElementById("memoryVideo");

    memoryVideo.addEventListener("pause",()=>{

    if(memoryCard.classList.contains("show")){

        music.play();

    }

});

memoryVideo.addEventListener("play",()=>{

    if(memoryCard.classList.contains("show")){

        music.pause();

    }

});

const memoryTitle =
    document.getElementById("memoryTitle");

const memoryText =
    document.getElementById("memoryText");

const closeMemory =
    document.getElementById("closeMemory");    

const memoryCounter =
    document.getElementById("memoryCounter");

//---------------------------------------------------------
// POEMA
//---------------------------------------------------------

const poemContainer =
    document.getElementById("poemContainer");

const poemText =
    document.getElementById("poemText");

const continueButton =
    document.getElementById("continueButton");
   
   
 //---------------------------------------------------------
// TAMAÑO DEL CANVAS
//---------------------------------------------------------

function resizeCanvas(){

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener(

    "resize",

    resizeCanvas

);


//---------------------------------------------------------
// VARIABLES PRINCIPALES
//---------------------------------------------------------

let particles = [];

//---------------------------------------------------------
// PUNTOS DEL RETRATO
//---------------------------------------------------------

const portraitPoints = [];

let animationState = "galaxy";

let animationStarted = false;

let memoriesFound = 0;

let totalMemories = 5;

//---------------------------------------------------------
// TRANSICIÓN AL POEMA
//---------------------------------------------------------

let currentTextPoints = [];

let transitionStart = 0;

const TRANSITION_TIME = 900;

let poemReady = false;

let poemFinished = false;

let portraitStart = 0;
const PORTRAIT_SWIRL_TIME = 1200;
//---------------------------------------------------------
// DATOS DE LOS RECUERDOS
//---------------------------------------------------------
const memoriesData = [

    {

        title:"Mi vida",

        text:"Me disculpo por siempre poner lo mismo y tambièn por dejarle esperando todo el día pero, recuerde que lo mejor siempre llega. Y ya llegué sjsjsj, te amo mi vida, mucho mucho mucho. Y ahora mismo subo la historia, mi niña no puede ser espectadora, nunca, muaks",

        image:"B4.jpeg"

    },

    {

        title:"Tontia",

        text:"Realmente creyó que me iba a olvidar de nuestra promesa mi vida? Nunca jamás lo haría. Pero si, lo admito, la hice esperar",

        image:"B2.jpeg"

    },

    {

        title:"anoche",

        text:"Recuerdo bien que le prometí que subiría nuestra historia amor pero, recordé que hoy es un dia especial para usted. Así que me esperé",

        image:"B1.jpeg"

    },

    {

        title:"Todo un año",

        text:"Aunque usted no me crea, desde hace un año no he parado de dedicarle una canción en mis notas bb",

        video:"BV1.mp4"

    },

    {

        title:"Mi persona favorita",

        text:"Nunca olvidaré el primer día que te encontré en este basto mundo mi amor, te amo con todo el corazón",

        image:"recuerdo 5.jpeg"

    }

];
/*=========================================================
                PARTE 2
                CÁMARA
=========================================================*/

//---------------------------------------------------------
// CÁMARA
//---------------------------------------------------------

const camera = {

    x: 0,
    y: 0,

    targetX: 0,
    targetY: 0,

    speed: 0.08,

    dragging: false,

    lastX: 0,
    lastY: 0

};

//---------------------------------------------------------
// CANVAS DEL POEMA
//---------------------------------------------------------

const textCanvas =
    document.createElement("canvas");

const textCtx =
    textCanvas.getContext("2d");

textCanvas.width = 1200;

textCanvas.height = 700;


//---------------------------------------------------------
// MOUSE
//---------------------------------------------------------

canvas.addEventListener("mousedown",(e)=>{

   if(
    animationState !== "galaxy" &&
    animationState !== "poem" &&
    animationState !== "portrait"
) return;

    camera.dragging = true;

    camera.lastX = e.clientX;
    camera.lastY = e.clientY;

});


window.addEventListener("mouseup",()=>{

    camera.dragging = false;

});


window.addEventListener("mousemove",(e)=>{

    if(!camera.dragging) return;

    const dx = e.clientX - camera.lastX;
    const dy = e.clientY - camera.lastY;

    camera.targetX -= dx;
    camera.targetY -= dy;

    camera.lastX = e.clientX;
    camera.lastY = e.clientY;

});


//---------------------------------------------------------
// TOUCH
//---------------------------------------------------------

canvas.addEventListener("touchstart",(e)=>{

   if(
    animationState !== "galaxy" &&
    animationState !== "poem" &&
    animationState !== "portrait"
) return;

    const touch = e.touches[0];

    camera.dragging = true;

    camera.lastX = touch.clientX;
    camera.lastY = touch.clientY;

});


canvas.addEventListener("touchmove",(e)=>{

    if(!camera.dragging) return;

    const touch = e.touches[0];

    const dx = touch.clientX - camera.lastX;
    const dy = touch.clientY - camera.lastY;

    camera.targetX -= dx;
    camera.targetY -= dy;

    camera.lastX = touch.clientX;
    camera.lastY = touch.clientY;

});


canvas.addEventListener("touchend",()=>{

    camera.dragging = false;

});

//---------------------------------------------------------
// CONTINUAR DESPUÉS DEL POEMA
//---------------------------------------------------------

continueButton.addEventListener("click", () => {

    continueButton.classList.remove("show");

    continueButton.style.display = "none";

    for(let i = 0; i < particles.length; i++){

        particles[i].alpha = 1;

    }
    
    portraitStart = Date.now();

    animationState = "portrait";

});


//---------------------------------------------------------
// ACTUALIZAR CÁMARA
//---------------------------------------------------------

function updateCamera(){

    camera.x +=
        (camera.targetX - camera.x)
        * camera.speed;

    camera.y +=
        (camera.targetY - camera.y)
        * camera.speed;

}
/*=========================================================
                PARTE 3
            CLASE PARTICLE
=========================================================*/

class Particle{

    constructor(x,y,color){

        //-------------------------------------------------
        // POSICIÓN
        //-------------------------------------------------

        this.x = x;
        this.y = y;

        this.homeX = x;
        this.homeY = y;

        //-------------------------------------------------
        // APARIENCIA
        //-------------------------------------------------

        this.color = color;

        this.size = 2.5;

        this.alpha = 1;

        //-------------------------------------------------
        // GALAXIA
        //-------------------------------------------------

       this.radius =
        Math.pow(Math.random(), 0.65) * 550;

        this.galaxyAngle =
            Math.random()*Math.PI*2;

        this.galaxySpeed =
            0.0015 + Math.random()*0.002;

        this.armOffset =
            Math.random()*Math.PI*2;

        this.depth =
            Math.random();

        //-------------------------------------------------
        // MOVIMIENTO
        //-------------------------------------------------

        this.vx = 0;
        this.vy = 0;

        //-------------------------------------------------
        // ESTRELLA ESPECIAL
        //-------------------------------------------------

        this.special = false;

        this.discovered = false;

        this.memoryID = -1;

        this.title = "";

        this.text = "";

        this.image = "";

        //-------------------------------------------------
        // EFECTOS
        //-------------------------------------------------

        this.twinkle =
            Math.random()*Math.PI*2;


        //-------------------------------------------------
        // ID
        //-------------------------------------------------

            this.id = 0;

         //-------------------------------------------------
        // DESTINO
        //-------------------------------------------------

        this.targetX = this.x;

        this.targetY = this.y;

        this.homeX = this.x;
        this.homeY = this.y;

        this.mode = "galaxy";

    }

    

    //-----------------------------------------------------
    // ACTUALIZAR
    //-----------------------------------------------------

   update(){

    const centerX =
        canvas.width / 2;

    const centerY =
        canvas.height / 2;

    //-------------------------------------------------
    // GALAXIA
    //-------------------------------------------------

    if( animationState === "galaxy" &&
    this.mode === "galaxy"){

        this.galaxyAngle +=
            this.galaxySpeed;

        const spiral =
            this.radius * 0.018;

        const angle =
            this.galaxyAngle +
            spiral +
            this.armOffset;

        const distance =
            this.radius *
            (0.7 + this.depth * 0.5);

        const targetX =
            centerX +
            Math.cos(angle) * distance;

        const targetY =
            centerY +
            Math.sin(angle) * distance;

        this.vx +=
            (targetX - this.x) * 0.02;

        this.vy +=
            (targetY - this.y) * 0.02;

        this.vx *= 0.90;
        this.vy *= 0.90;

          this.x += this.vx;
        this.y += this.vy;

    }

//-------------------------------------------------
// TRANSICIÓN AL CENTRO
//-------------------------------------------------

if(animationState === "transition"){

    const centerX =
        canvas.width / 2;

    const centerY =
        canvas.height / 2;


    this.vx +=
        (centerX - this.x) * 0.015;


    this.vy +=
        (centerY - this.y) * 0.015;


    this.vx *= 0.92;

    this.vy *= 0.92;


    this.x += this.vx;

    this.y += this.vy;

}

//-------------------------------------------------
// TARGET
//-------------------------------------------------

if(animationState === "poem" && this.mode === "target"){

    this.vx +=
        (this.targetX - this.x) * 0.018;

    this.vy +=
        (this.targetY - this.y) * 0.018;

    this.vx *= 0.90;
    this.vy *= 0.90;

    this.x += this.vx;
    this.y += this.vy;

}
//-------------------------------------------------
// FORMAR RETRATO
//-------------------------------------------------

if(animationState === "portrait"){

    const elapsed = Date.now() - portraitStart;
if(elapsed < PORTRAIT_SWIRL_TIME){

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    const dx = this.x - cx;
    const dy = this.y - cy;

    const angle = Math.atan2(dy, dx);

    // fuerza hacia el centro
   const collapse =
    0.020 * (elapsed / PORTRAIT_SWIRL_TIME);

    this.vx += (-dx) * collapse;
    this.vy += (-dy) * collapse;;

    // fuerza de giro
    this.vx += Math.cos(angle + Math.PI/2) * 1.2;
    this.vy += Math.sin(angle + Math.PI/2) * 1.2;

}

if(elapsed < PORTRAIT_SWIRL_TIME){

    this.x += this.vx;
    this.y += this.vy;

    return;

}

    this.vx += (this.homeX - this.x) * 0.008;
    this.vy += (this.homeY - this.y) * 0.008;


    this.vx *= 0.90;
    this.vy *= 0.90;

    this.x += this.vx;
    this.y += this.vy;

}

}


    //-----------------------------------------------------
    // DIBUJAR
    //-----------------------------------------------------

    draw(){

        let drawX =
            this.x - camera.x;

        let drawY =
            this.y - camera.y;

        let glow =
            0.5 +
            Math.sin(

                Date.now()*0.003 +
                this.twinkle

            )*0.5;

        let size =
            this.size;

//-------------------------------------------------
        // ESTRELLAS ESPECIALES
        //-------------------------------------------------

      if(
    this.special &&
    animationState === "galaxy"
){

    const pulse =
        1 + Math.sin(Date.now()*0.004 + this.twinkle) * 0.25;

    let halo = size * 7 * pulse;

    if(this === nearbyParticle){

        halo = size * 10 * pulse;

    }

    ctx.shadowBlur = 35;
    ctx.shadowColor = "#7FE8FF";

    ctx.beginPath();

    ctx.globalAlpha =
        this === nearbyParticle
        ? 0.70
        : 0.35;

    ctx.fillStyle = "#7FE8FF";

    ctx.arc(
        drawX,
        drawY,
        halo,
        0,
        Math.PI * 2
    );

    ctx.fill();

    ctx.shadowBlur = 18;

    ctx.beginPath();

    ctx.globalAlpha = 1;

    ctx.fillStyle = "#FFFFFF";

    ctx.arc(
        drawX,
        drawY,
        size * 0.9,
        0,
        Math.PI * 2
    );

    ctx.fill();

    ctx.shadowBlur = 0;

}

//-------------------------------------------------
// NO DIBUJAR ESTRELLAS ESPECIALES FUERA DE LA GALAXIA
//-------------------------------------------------

if(this.special && animationState !== "galaxy"){

    return;

}
        //-------------------------------------------------
        // BRILLO
        //-------------------------------------------------
        ctx.beginPath();

        ctx.globalAlpha =
            this.alpha;

        ctx.fillStyle =
            this.color;

        ctx.arc(

            drawX,

            drawY,

            size,

            0,

            Math.PI*2

        );

        ctx.fill();

        //-------------------------------------------------
        // HALO
        //-------------------------------------------------

if(this.special){

    // Pulso
    const pulse =
        1 + Math.sin(Date.now()*0.004 + this.twinkle) * 0.25;

    let halo = size * 7 * pulse;

    if(this === nearbyParticle){

        halo = size * 10 * pulse;

    }

    // Brillo exterior
    ctx.shadowBlur = 35;
    ctx.shadowColor = "#7FE8FF";

    ctx.beginPath();

    ctx.globalAlpha =
        this === nearbyParticle
        ? 0.70
        : 0.35;

    ctx.fillStyle = "#7FE8FF";

    ctx.arc(

        drawX,

        drawY,

        halo,

        0,

        Math.PI * 2

    );

    ctx.fill();

    // Destello central
    ctx.shadowBlur = 18;

    ctx.beginPath();

    ctx.globalAlpha = 1;

    ctx.fillStyle = "#FFFFFF";

    ctx.arc(

        drawX,

        drawY,

        size * 0.9,

        0,

        Math.PI * 2

    );

    ctx.fill();

    ctx.shadowBlur = 0;

}

        ctx.globalAlpha = 1;

    }

}
/*=========================================================
                PARTE 4
            LEER LA IMAGEN
=========================================================*/

//---------------------------------------------------------
// CANVAS OCULTO
//---------------------------------------------------------

const imageCanvas =
    document.createElement("canvas");

const imageCtx =
    imageCanvas.getContext("2d");

const PARTICLE_GAP = 4;


//---------------------------------------------------------
// CARGAR IMAGEN
//---------------------------------------------------------

portrait.onload = processImage;

if(portrait.complete){

    processImage();

}


//---------------------------------------------------------
// LEER IMAGEN
//---------------------------------------------------------

function processImage(){

    particles = [];
    
    const originalWidth =
        portrait.naturalWidth;

    const originalHeight =
        portrait.naturalHeight;

    const portraitHeight =
        canvas.height * 0.90;

    const scale =
        portraitHeight / originalHeight;

    const width =
        Math.floor(originalWidth * scale);

    const height =
        Math.floor(originalHeight * scale);

    imageCanvas.width = width;
    imageCanvas.height = height;

    imageCtx.clearRect(

        0,
        0,

        width,
        height

    );

    imageCtx.drawImage(

        portrait,

        0,
        0,

        width,
        height

    );

    const data =
        imageCtx.getImageData(

            0,
            0,

            width,
            height

        ).data;

    const offsetX =
        (canvas.width - width)/2;

    const offsetY =
        (canvas.height - height)/2;

    //-----------------------------------------------------
    // CREAR PARTÍCULAS
    //-----------------------------------------------------

    for(let y=0;y<height;y+=PARTICLE_GAP){

        for(let x=0;x<width;x+=PARTICLE_GAP){

            const index =
                (y*width+x)*4;

            const r=data[index];
            const g=data[index+1];
            const b=data[index+2];
            const a=data[index+3];

            if(a<120) continue;

            if(
                r>245 &&
                g>245 &&
                b>245
            ) continue;

            const particle =

    new Particle(

        offsetX+x,

        offsetY+y,

        `rgb(${r},${g},${b})`

    );

particle.homeX = offsetX + x;
particle.homeY = offsetY + y;

portraitPoints.push({

    x: offsetX + x,

    y: offsetY + y

});
particle.homeX = offsetX + x;
particle.homeY = offsetY + y;
particles.push(particle);

        }

    }

    createSpecialStars();

    console.log(

        "Partículas:",

        particles.length

    );

}


//---------------------------------------------------------
// ESTRELLAS ESPECIALES
//---------------------------------------------------------

function createSpecialStars(){

    // Posiciones repartidas por toda la galaxia
    const positions = [

        0.08,
        0.28,
        0.50,
        0.72,
        0.92

    ];

    for(let i = 0; i < memoriesData.length; i++){

        const baseIndex = Math.floor(
            particles.length * positions[i]
        );

        const randomOffset = Math.floor(
            (Math.random() - 0.5) * 250
        );

        const index = Math.max(
            0,
            Math.min(
                particles.length - 1,
                baseIndex + randomOffset
            )
        );

        const particle = particles[index];

        particle.special = true;
        particle.memoryID = i;
        particle.discovered = false;

        particle.title = memoriesData[i].title;
        particle.text = memoriesData[i].text;
        particle.image = memoriesData[i].image;
        particle.video= memoriesData[i].video;

        console.log(
            "⭐ Estrella creada:",
            particle.title
        );

    }

}
/*=========================================================
                PARTE 6
            EXPLORACIÓN
=========================================================*/

//---------------------------------------------------------
// ESTRELLA CERCANA
//---------------------------------------------------------

let nearbyParticle = null;

function detectNearbyParticle(){

    nearbyParticle = null;

    for(const particle of particles){

       if(!particle.special || particle.discovered) continue;

        const screenX =
            particle.x - camera.x;

        const screenY =
            particle.y - camera.y;

        const dx =
            screenX - canvas.width/2;

        const dy =
            screenY - canvas.height/2;

        const distance =
            Math.sqrt(dx*dx + dy*dy);

        if(distance < 150){

    nearbyParticle = particle;

    console.log("⭐ Estrella encontrada:", particle.title);

    return;

}

    }

}

//---------------------------------------------------------
// ABRIR RECUERDO
//---------------------------------------------------------

function openMemory(particle){

    console.log("📖 Abriendo recuerdo:", particle.title);

   if(particle.video){

    // Pausar música de fondo
    music.pause();

    memoryImage.style.display = "none";

    memoryVideo.style.display = "block";

    memoryVideo.src = particle.video;

    memoryVideo.load();

    memoryVideo.play();


    }else{

        memoryVideo.pause();

        memoryVideo.style.display = "none";

        memoryImage.style.display = "block";

        memoryImage.src = particle.image;

    }

    memoryTitle.textContent =
        particle.title;

    memoryText.textContent =
        particle.text;

    memoryCard.classList.add("show");

    if(!particle.discovered){

        particle.discovered = true;

        memoriesFound++;

        memoryCounter.textContent =

            memoriesFound +

            " / " +

            totalMemories +

            " recuerdos descubiertos";

    }

}
//---------------------------------------------------------
// CLICK
//---------------------------------------------------------

canvas.addEventListener("click",()=>{

    console.log("🖱️ CLICK DETECTADO");

    if(!nearbyParticle){

        console.log("No hay estrella");

        return;

    }

    console.log("Abriendo:", nearbyParticle.title);

    openMemory(nearbyParticle);

});

//---------------------------------------------------------
// CERRAR TARJETA
//---------------------------------------------------------

closeMemory.addEventListener("click",()=>{

    music.play();
    memoryVideo.pause();
    memoryVideo.currentTime = 0;    

    memoryCard.classList.remove("show");

    if(memoriesFound >= totalMemories && !poemFinished){

        poemFinished = true;

        instructions.style.display = "none";

        memoryCounter.style.display = "none";

        poemContainer.classList.add("show");

        transitionStart = Date.now();

        animationState = "transition";

    }

});
/*=========================================================
                PARTE 5
            MOTOR GALAXIA
=========================================================*/

//---------------------------------------------------------
// ACTUALIZAR PARTÍCULAS
//---------------------------------------------------------

function updateParticles(){

    for(const particle of particles){

        particle.update();

        particle.draw();

    }

}


//---------------------------------------------------------
// LIMPIAR
//---------------------------------------------------------

function clearCanvas(){

    ctx.fillStyle =
        "rgba(0,0,0,0.18)";

    ctx.fillRect(

        0,

        0,

        canvas.width,

        canvas.height

    );

}

//---------------------------------------------------------
// NÚCLEO DE LA GALAXIA
//---------------------------------------------------------

function drawGalaxyCore(){

    const cx = canvas.width / 2 - camera.x;
    const cy = canvas.height / 2 - camera.y;

    const gradient = ctx.createRadialGradient(

        cx,
        cy,
        0,

        cx,
        cy,
        180

    );

    gradient.addColorStop(0, "rgba(255,255,255,0.95)");
    gradient.addColorStop(0.15, "rgba(150,240,255,0.9)");
    gradient.addColorStop(0.35, "rgba(70,170,255,0.55)");
    gradient.addColorStop(0.65, "rgba(40,100,255,0.18)");
    gradient.addColorStop(1, "rgba(0,0,0,0)");

    ctx.beginPath();

    ctx.fillStyle = gradient;

    ctx.arc(

        cx,
        cy,
        180,

        0,
        Math.PI * 2

    );

    ctx.fill();

}

//---------------------------------------------------------
// NEBULOSA
//---------------------------------------------------------

let nebulaRotation = 0;

function drawNebula(){

    const cx = canvas.width / 2 - camera.x;
    const cy = canvas.height / 2 - camera.y;

    nebulaRotation += 0.00015;

    ctx.save();

    ctx.translate(cx, cy);

    ctx.rotate(nebulaRotation);

    //-------------------------------------------------
    // BRAZO AZUL
    //-------------------------------------------------

    let g1 = ctx.createRadialGradient(
        -180, -80,
        0,

        -180, -80,
        320
    );

    g1.addColorStop(0,"rgba(80,255,255,.22)");
    g1.addColorStop(.5,"rgba(60,180,255,.12)");
    g1.addColorStop(1,"rgba(0,0,0,0)");

    ctx.fillStyle = g1;

    ctx.beginPath();

    ctx.ellipse(

        -120,
        -40,

        420,
        120,

        Math.PI/5,

        0,
        Math.PI*2

    );

    ctx.fill();

    //-------------------------------------------------
    // BRAZO MORADO
    //-------------------------------------------------

    let g2 = ctx.createRadialGradient(

        180,
        90,

        0,

        180,
        90,

        330

    );

    g2.addColorStop(0,"rgba(170,90,255,.22)");
    g2.addColorStop(.5,"rgba(120,60,255,.12)");
    g2.addColorStop(1,"rgba(0,0,0,0)");

    ctx.fillStyle = g2;

    ctx.beginPath();

    ctx.ellipse(

        140,
        60,

        430,
        130,

        -Math.PI/5,

        0,
        Math.PI*2

    );

    ctx.fill();

    ctx.restore();

}

//---------------------------------------------------------
// LOOP
//---------------------------------------------------------
function animate(){

    clearCanvas();

    updateCamera();

    if(
        animationState === "galaxy" ||
        animationState === "collapse"
    ){

        drawNebula();

        drawGalaxyCore();

    }

    updateParticles();

    if(animationState === "transition"){

        if(Date.now() - transitionStart > 1500){

            console.log("CAMBIANDO A POEMA");

            animationState = "poem";

            formText([
                "Primera línea",
                "Segunda línea",
                "Tercera línea"
            ]);

        }

    }

    detectNearbyParticle();

    if(nearbyParticle){

        ctx.fillStyle = "white";
        ctx.font = "20px Arial";
        ctx.textAlign = "center";

        ctx.fillText(

            "⭐ ENCONTRADA",

            canvas.width / 2,

            canvas.height - 50

        );

    }

    requestAnimationFrame(animate);

}
function animate(){

    clearCanvas();

    updateCamera();

    updateParticles();

    if(
    animationState === "galaxy" ||
    animationState === "collapse"
){

    drawGalaxyCore();

}

 if(animationState === "transition"){

    if(Date.now() - transitionStart > 1500){

        console.log("CAMBIANDO A POEMA");

        animationState = "poem";

       formText([
    "Te adoro, cariño",
    "Sé cuanto te gusta oír eso",
    "Hoy en tu día especial",
    "quiero amarte. Siempre te amaré"
]);

    }
}

    detectNearbyParticle();

    if(nearbyParticle){

        ctx.fillStyle = "white";

        ctx.font = "20px Arial";

        ctx.textAlign = "center";

        ctx.fillText(

            "⭐ ENCONTRADA",

            canvas.width / 2,

            canvas.height - 15

        );

    }

    requestAnimationFrame(

        animate

    );

}

//---------------------------------------------------------
// DIBUJAR TEXTO EN CANVAS
//---------------------------------------------------------

function createTextTargets(text){

    textCtx.clearRect(
        0,
        0,
        textCanvas.width,
        textCanvas.height
    );

    textCtx.fillStyle = "white";

    textCtx.textAlign = "center";

    textCtx.font = "bold 70px Arial";

    //-------------------------------------------------
    // SI ES UNA SOLA LÍNEA
    //-------------------------------------------------

    if(typeof text === "string"){

        textCtx.fillText(

            text,

            textCanvas.width / 2,

            textCanvas.height / 2

        );

        return;

    }

    //-------------------------------------------------
    // SI ES UN POEMA (ARRAY)
    //-------------------------------------------------

    const lineHeight = 90;

    const startY =
        textCanvas.height / 2 -
        ((text.length - 1) * lineHeight) / 2;

    for(let i = 0; i < text.length; i++){

        textCtx.fillText(

            text[i],

            textCanvas.width / 2,

            startY + i * lineHeight

        );

    }

}

//---------------------------------------------------------
// OBTENER PUNTOS DEL TEXTO
//---------------------------------------------------------

function getTextPoints(){

    const points = [];

    const imageData = textCtx.getImageData(

        0,

        0,

        textCanvas.width,

        textCanvas.height

    );

    const data = imageData.data;

    const gap = 6;

    for(let y=0; y<textCanvas.height; y+=gap){

        for(let x=0; x<textCanvas.width; x+=gap){

            const index =

                (y * textCanvas.width + x) * 4;

            if(data[index + 3] > 150){

                points.push({

                    x,

                    y

                });

            }

        }

    }

    return points;

}

//---------------------------------------------------------
// ENVIAR PARTÍCULAS AL TEXTO
//---------------------------------------------------------

function formText(text){

    createTextTargets(text);

    const points = getTextPoints();

    for(let i = 0; i < particles.length; i++){

        if(i < points.length){

            particles[i].mode = "target";

            particles[i].targetX =
                points[i].x +
                (canvas.width - textCanvas.width)/2;

            particles[i].targetY =
                points[i].y +
                (canvas.height - textCanvas.height)/2;
                particles[i].alpha = 1;

        }else{

            particles[i].alpha = 0;

        }

    }

   setTimeout(() => {

    continueButton.style.display = "block";

    continueButton.classList.add("show");

}, 800);

}
//---------------------------------------------------------
// INICIAR
//---------------------------------------------------------

animate();

