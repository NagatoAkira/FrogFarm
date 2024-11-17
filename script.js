canvas = document.querySelector("canvas")
ctx = canvas.getContext('2d')

canvas.height = window.innerHeight
canvas.width = window.innerWidth

var scene = new Scene()
var camera = new Camera()

var player = new Player()

const fps = 60
function main(){
	setTimeout(()=>{
	window.requestAnimationFrame(main)
	}, 1000/fps)
	gameUpdate()
	scene.update()
	camera.update()

	player.update()

	mouse.isClicked = false // To register click of mouse
	defineMapDirection() // Define Direction for Player
}

main()