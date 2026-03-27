const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(75,window.innerWidth/window.innerHeight,0.1,1000)

const renderer = new THREE.WebGLRenderer({
canvas:document.getElementById("city3d"),
alpha:true
})

renderer.setSize(window.innerWidth,window.innerHeight)

camera.position.z = 80

const geometry = new THREE.BoxGeometry(2,2,10)
const material = new THREE.MeshBasicMaterial({color:0xd4af37})

for(let i=0;i<300;i++){

let building = new THREE.Mesh(geometry,material)

building.position.x=(Math.random()-0.5)*200
building.position.y=(Math.random()-0.5)*200

scene.add(building)

}

function animate(){

requestAnimationFrame(animate)

scene.rotation.z += 0.0006

renderer.render(scene,camera)

}

animate()