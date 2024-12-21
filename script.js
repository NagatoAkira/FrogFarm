canvas = document.querySelector("canvas")
ctx = canvas.getContext('2d')

canvas.height = window.innerHeight
canvas.width = window.innerWidth

ctx.font = "15px Roboto"

// Scene,camera,player and tongue must be global
var scene = new Scene()
var camera = new Camera()

// Every object which type of "GameObject" must contain basis in variable "self" 
var player = new Player()
var tongue = new Tongue()
var tree01 = new Tree(150,150)
var tree02 = new Tree(50,250)
var berrybush01 = new BerryBush(250,150)
//var bonfire = new Bonfire(150,350)
//bonfire = bonfire.copy()

var inventory = new Inventory()
var healthbar = new HealthBar(30,30,5)
var energybar = new EnergyBar(20,70,100)

var buttons = {openInventory: new ButtonLink(inventory,window.innerWidth-60, window.innerHeight-60,80,80,"Inventory",'sprites/animations/head.png')}

var updategameobjects = [player,tongue,tree01,tree02,berrybush01] // It needs to sort all gameobjects for overlapping

var craftStructureSystem = new CraftStructureManager(120,50)
craftStructureSystem.addCraft(new Bonfire(),"Bonfire")
craftStructureSystem.addCraft(new Furnace(),"Furnace")

// TEST
let transfer = new TransferCells() // Test
transfer.addInput("input",new Cell(null,550,350,50,50),true)
transfer.addOutput("output",new Cell(null,550,410,50,50))
transfer.addReceipt("fried berries", {"input":"berrybush"}, {"output":"berrybush"}, 60*5)


const fps = 60
function main(){
	setTimeout(()=>{
	window.requestAnimationFrame(main)
	}, 1000/fps)
	gameUpdate()
	
	player.move()
	player.collide()
	camera.update()

	updategameobjects.forEach((obj)=>{obj.update()})
	updategameobjects.sort((a,b)=>a.self.y-b.self.y)

	for(let btn in buttons){buttons[btn].update()} // Update Buttons
 	// Inventory updates in buttonlink function as window object
	healthbar.update()
	energybar.update()

	craftStructureSystem.update()
	
	if(inventory.isVisible){
	transfer.update() 
	}

	scene.update()
	
	activecell.update()

	mouse.isClicked = false // To register click of mouse
	mouse.scroll = null // If player doesn't scroll null it
	defineMapDirection() // Define Direction for Player
}
setInterval(()=>{
	tongue.subprocess()
	scene.subprocess()
	camera.subprocess()
},500)
main()