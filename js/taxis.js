// const canvas = document.getElementById("taxiMap")
// const ctx = canvas.getContext("2d")

// canvas.width = window.innerWidth
// canvas.height = 500

// const taxis=[]

// for(let i=0;i<40;i++){

// taxis.push({
// x:Math.random()*canvas.width,
// y:Math.random()*canvas.height,
// dx:(Math.random()-0.5)*2,
// dy:(Math.random()-0.5)*2
// })

// }

// function draw(){

// ctx.clearRect(0,0,canvas.width,canvas.height)

// taxis.forEach(t=>{

// t.x+=t.dx
// t.y+=t.dy

// ctx.beginPath()
// ctx.arc(t.x,t.y,4,0,Math.PI*2)
// ctx.fillStyle="#d4af37"
// ctx.fill()

// })

// requestAnimationFrame(draw)

// }

// draw()

const canvas = document.getElementById("taxiMap")
const ctx = canvas.getContext("2d")

canvas.width = window.innerWidth
canvas.height = 500

// ---- CITY GRID (ROADS) ----
const roadSpacing = 80
const roads = []

for(let x=0;x<canvas.width;x+=roadSpacing){
roads.push({type:"vertical",pos:x})
}

for(let y=0;y<canvas.height;y+=roadSpacing){
roads.push({type:"horizontal",pos:y})
}

// ---- TAXIS ----
const taxis=[]

for(let i=0;i<40;i++){

let road = roads[Math.floor(Math.random()*roads.length)]

if(road.type==="vertical"){

taxis.push({
x:road.pos,
y:Math.random()*canvas.height,
dx:0,
dy:(Math.random()>0.5?1:-1)*2
})

}else{

taxis.push({
x:Math.random()*canvas.width,
y:road.pos,
dx:(Math.random()>0.5?1:-1)*2,
dy:0
})

}

}

// ---- DRAW CITY MAP ----
function drawMap(){

ctx.fillStyle="#111"
ctx.fillRect(0,0,canvas.width,canvas.height)

// roads
ctx.strokeStyle="#2b2b2b"
ctx.lineWidth=20

roads.forEach(r=>{

ctx.beginPath()

if(r.type==="vertical"){
ctx.moveTo(r.pos,0)
ctx.lineTo(r.pos,canvas.height)
}else{
ctx.moveTo(0,r.pos)
ctx.lineTo(canvas.width,r.pos)
}

ctx.stroke()

})

// road center lines
ctx.strokeStyle="#555"
ctx.lineWidth=2
ctx.setLineDash([10,10])

roads.forEach(r=>{

ctx.beginPath()

if(r.type==="vertical"){
ctx.moveTo(r.pos,0)
ctx.lineTo(r.pos,canvas.height)
}else{
ctx.moveTo(0,r.pos)
ctx.lineTo(canvas.width,r.pos)
}

ctx.stroke()

})

ctx.setLineDash([])
}

// ---- ANIMATION ----
function draw(){

ctx.clearRect(0,0,canvas.width,canvas.height)

drawMap()

taxis.forEach(t=>{

t.x+=t.dx
t.y+=t.dy

// LOOP taxis across map
if(t.x>canvas.width) t.x=0
if(t.x<0) t.x=canvas.width
if(t.y>canvas.height) t.y=0
if(t.y<0) t.y=canvas.height

ctx.beginPath()
ctx.arc(t.x,t.y,5,0,Math.PI*2)
ctx.fillStyle="#d4af37"
ctx.fill()

})

requestAnimationFrame(draw)

}

draw()