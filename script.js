canvas = document.querySelector("canvas")
ctx = canvas.getContext('2d')

canvas.height = window.innerHeight
canvas.width = window.innerWidth

var scene = new Scene()
var camera = new Camera()

var player = new Player()
var tongue = new Tongue()

const fps = 60
function main(){
	setTimeout(()=>{
	window.requestAnimationFrame(main)
	}, 1000/fps)
	gameUpdate()


	player.update()
	camera.update()

	tongue.update()
	scene.update()
	
	
	mouse.isClicked = false // To register click of mouse
	defineMapDirection() // Define Direction for Player
}

main()