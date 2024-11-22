canvas = document.querySelector("canvas")
ctx = canvas.getContext('2d')

canvas.height = window.innerHeight
canvas.width = window.innerWidth

// Scene,camera,player and tongue must be global
var scene = new Scene()
var camera = new Camera()

var player = new Player()
var tongue = new Tongue()

var test = new EnvironmentObject(150,150,50,80,50)
var drop = new DropObject(250,250,25,25)

const fps = 60
function main(){
	setTimeout(()=>{
	window.requestAnimationFrame(main)
	}, 1000/fps)
	gameUpdate()


	player.move()
	camera.update()

	player.update()
	tongue.update()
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