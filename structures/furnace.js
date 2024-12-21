class Furnace{
	constructor(x,y){
		this.prime = new Structure(x,y,100,100)
		this.self = this.prime.self
		this.self.collision.type = 'square'

		// Animations
		this.animations = {}
		this.animations.nearby = {radius:30,pulsing:new FrameTimer(40),invert:false}

		// Interface
		let y_ = 250 // Difference in height to stop overlapping with inventory
		this.transfer = new TransferCells()
		this.transfer.addInput("input",new Cell(null,canvas.width/2-50, canvas.height/2-y_,50,50),true)
		this.transfer.addOutput("output",new Cell(null,canvas.width/2+50, canvas.height/2-y_,50,50))
		this.transfer.addReceipt("fried berries", {"input":"berrybush"}, {"output":"berrybush"}, 60*5)

		this.window = new Window(canvas.width/2,canvas.height/2-y_,250,150,[this.transfer])

		this.buttons = {}
		this.buttons.open = new ButtonLink(this.window,this.self.x,this.self.y,
										   this.animations.nearby.radius,this.animations.nearby.radius,
										   "open")

		// Attention: You need add this stroke in the end of every structure object
		// It is necessary to update every structure functional 
		this.prime.pin(this)
	}
	drawInteractAbility(){
		function circle(x,y,radius){
			ctx.strokeStyle = 'blue'
			ctx.beginPath()
			ctx.arc(x,y,radius,0,Math.PI*2)
			ctx.stroke()
			ctx.closePath()
		}

		let pls = this.animations.nearby.pulsing
		let rad = this.animations.nearby.radius
		let product = 0.1
		if(getDistance(player.self.x, player.self.y, this.self.x, this.self.y)<100){
			pls.activate()
			ctx.beginPath()
			if(!this.animations.nearby.invert){
				circle(this.self.x, this.self.y, rad+pls.frames*product)
			}else{
				circle(this.self.x, this.self.y, rad+pls.max*product-pls.frames*product)
			}
			if(pls.frames == pls.max){
				this.animations.nearby.invert = !this.animations.nearby.invert
				pls.recharge()
			}
		}else{
			pls.recharge()
			this.window.isVisible = false
		}
	}
	open(){
		if(getDistance(player.self.x, player.self.y, this.self.x, this.self.y)<100){
			// Button update
			this.buttons.open.button.x = this.self.x
			this.buttons.open.button.y = this.self.y
			this.buttons.open.update()
		}
	}
	update(){
		if(!this.self.isVisible){return}
		this.drawInteractAbility()
		this.open()
	}
	copy(x,y){
		return (new this.constructor(x,y))
	}
}