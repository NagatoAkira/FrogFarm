canvas = document.querySelector("canvas")
ctx = canvas.getContext('2d')

canvas.height = window.innerHeight
canvas.width = window.innerWidth

// Scene,camera,player and tongue must be global
var scene = new Scene()
var camera = new Camera()

// Every object which type of "GameObject" must contain basis in variable "self" 
var player = new Player()
var tongue = new Tongue()
var tree01 = new Tree(150,150,50,80,50)
var tree02 = new Tree(150,250,50,80,50)

var inventory = new Inventory()

var updategameobjects = [player,tongue,tree01,tree02] // It needs to sort all gameobjects for overlapping

const fps = 60
function main(){
	setTimeout(()=>{
	window.requestAnimationFrame(main)
	}, 1000/fps)
	gameUpdate()

	player.move()
	player.collide()
	camera.update()

	updategameobjects.forEach((gmobj)=>{gmobj.update()})
	updategameobjects.sort((a,b)=>a.self.y-b.self.y)

	inventory.update()

	scene.update()
	
	mouse.isClicked = false // To register click of mouse
	defineMapDirection() // Define Direction for Player
}
setInterval(()=>{
	tongue.subprocess()
	scene.subprocess()
	camera.subprocess()
},500)

main()