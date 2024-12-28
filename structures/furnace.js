class Furnace{
	constructor(x,y){
		this.prime = new Structure(x,y,100,100)
		this.self = this.prime.self
		this.self.collision.type = 'square'

		// Animations
		this.animations = {}
		this.animations.nearby = {radius:30,pulsing:new FrameTimer(40),invert:false}

		// Interface
		let y_ = 90 // Difference in height to stop overlapping with inventory
		this.transfer = new TransferCells()
		this.transfer.addInput("input",new Cell(null,canvas.width/2-50, canvas.height/2-y_-25,50,50),true)
		this.transfer.addOutput("output",new Cell(null,canvas.width/2+50, canvas.height/2-y_-25,50,50))
		this.transfer.addReceipt("fried berries", {"input":"berrybush"}, {"output":"berrybush"}, 60*5)

		this.fuel = new FuelCell(new Cell(null, canvas.width/2-50,canvas.height/2-y_+60-25,50,50))
		this.fuel.addReceipt("wood",60*10)

		this.window = new Window(canvas.width/2,canvas.height/2-y_,250,150,[this.transfer])

		this.buttons = {}
		this.buttons.open = new ButtonLink(this.window,this.self.x,this.self.y,
										   this.animations.nearby.radius,this.animations.nearby.radius,
										   "open")
		this.save = {}
		this.save.inventory = {x:inventory.x,y:inventory.y,inProgress:false}

		this.distanceActivation = 100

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
		if(getDistance(player.self.x, player.self.y, this.self.x, this.self.y)<this.distanceActivation){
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
	drawProgress(){
		if(!this.window.isVisible){return}
		ctx.strokeStyle = 'blue'
		ctx.beginPath()
		// Fuel Progress
		let start = 1.5*Math.PI
		ctx.arc(this.window.x+50, this.window.y+35, 25, start, start+Math.PI*2*(this.fuel.time/this.fuel.max))
		ctx.stroke()
		// Transfer Progress
		let progress = this.transfer.active.receipt!=null ? this.transfer.active.receipt.time : 0
		progress = (progress-this.transfer.time)/progress
		ctx.moveTo(this.window.x-20, this.window.y-25)
		ctx.lineTo(this.window.x-20+progress*40, this.window.y-25)
		ctx.stroke() 
		ctx.closePath()
	}
	open(){
		if(getDistance(player.self.x, player.self.y, this.self.x, this.self.y)<this.distanceActivation){
			// Button update
			if(!this.window.isVisible){
				this.buttons.open.button.x = this.self.x
				this.buttons.open.button.y = this.self.y
				this.buttons.open.update()
			}else{
				this.window.update()
			}

			if(!this.save.inventory.inProgress){
			if(this.window.isVisible){
				this.save.inventory.x = inventory.x
				this.save.inventory.y = inventory.y
				this.save.inventory.inProgress = true

				inventory.y += inventory.height/2
			}
			}else{
				if(!this.window.isVisible){
					inventory.x = this.save.inventory.x
					inventory.y = this.save.inventory.y
					this.save.inventory.inProgress = false
				}
				// Wait until previous and current frame of inventory sync
				if(inventory.prev.y == inventory.y && 
				   inventory.prev.x == inventory.x){
				   inventory.isVisible = true
				}
			}
		}else{
			if(this.save.inventory.inProgress){
				inventory.x = this.save.inventory.x
				inventory.y = this.save.inventory.y
				inventory.isVisible = false
			}
			this.save.inventory.inProgress = false
		}
	}
	checkFuel(){ // Check fuel presence to continue transfer 
		if(!this.window.isVisible){return}

		this.fuel.update()
		this.transfer.isWork = this.fuel.time>0
		// If fuel is ended progress of transfer will decrease
		if(this.transfer.active.receipt!=null){
		if(this.fuel.time==0 && this.transfer.time<this.transfer.active.receipt.time){
			this.transfer.time++
		}
		}
	}
	update(){
		if(!this.self.isVisible){return}
		this.drawInteractAbility()
		
		this.open()
		this.drawProgress()

		this.checkFuel()

		if(this.buttons.open.button.isVisible && this.window.isVisible){
			this.buttons.open.button.isVisible = false
		}
	}
	copy(x,y){
		return (new this.constructor(x,y))
	}
}