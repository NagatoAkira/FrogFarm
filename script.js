canvas = document.querySelector("canvas")
ctx = canvas.getContext('2d')

canvas.height = window.innerHeight
canvas.width = window.innerWidth

// Scene,camera,player and tongue must be global
var scene = new Scene()
var camera = new Camera()

var player = new Player()
var tongue = new Tongue()

var test = new GameObject(150,150,20,20)

const fps = 60
function main(){
	setTimeout(()=>{
	window.requestAnimationFrame(main)
	}, 1000/fps)
	gameUpdate()


	player.move()
	camera.update()

	tongue.update()
	player.update()
	scene.update()
	
	mouse.isClicked = false // To register click of mouse
	defineMapDirection() // Define Direction for Player
}
setInterval(()=>{
	scene.subprocess()
	camera.subprocess()
},500)

main()