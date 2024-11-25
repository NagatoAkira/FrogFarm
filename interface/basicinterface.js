class ActiveCell{
	constructor(){
		this.prev = null // Start activated cell (keydown)
		this.self = null // End activated cell (keyup)

		this.drag = {}
		this.drag.timerbeforeShowPressedObject = new FrameTimer(10) // Timer to draw kept object
	}
	drawGizmos(){
		let gap = 5
		ctx.strokeStyle = 'blue'
		if(this.self != null){
			ctx.strokeRect(this.self.x-this.self.width/2+gap,this.self.y-this.self.height/2+gap,
						   this.self.width-gap*2,this.self.height-gap*2)
		}

		// Draw Dragged Object After Any Time
		if(mouse.isPressed){
			if(this.self != null){
			if(this.drag.timerbeforeShowPressedObject.max <= this.drag.timerbeforeShowPressedObject.frames)
			{
				if(this.self.content != null){
					let gap = 15
					ctx.strokeStyle = "red"
					ctx.strokeRect(mouse.x-this.self.width/2+gap, mouse.y-this.self.height/2+gap, 
								   this.self.width-gap*2, this.self.height-gap*2)
				}
			}
			}
		}else{
			this.drag.timerbeforeShowPressedObject.recharge()
		}
		this.drag.timerbeforeShowPressedObject.activate()
	}
	checkActive(){ // If mouse clicked out of any cell active cell must be equal to null
		if(mouse.isClicked){
			if(!this.self.isActivated("click")){
				this.self = null
				this.prev = null
			}
		}
	}
	dragObject(){
		if(mouse.isClicked){ // Drag Objects with click
		if(this.self!=null && this.prev!=null){
			if(this.self.id != this.prev.id){
				if(this.prev.content != null && this.self.content != null){ 
					if(this.prev.content.name == this.self.content.name){ // If drag into cell with same object
						this.prev.amount--
						this.self.amount++
						if(this.prev.amount <= 0){
							this.prev.amount = 0
							this.prev.content = null
						}
						this.prev = null
						this.self = null
					}
				}
				else
				if(this.prev.content != null && this.self.content == null){ // If drag into empty cell
					this.self.content = this.prev.content
					this.prev.amount--
					this.self.amount++
					if(this.prev.amount <= 0){
						this.prev.amount = 0
						this.prev.content = null
					}
					this.prev = null
					this.self = null
				}	
			}
		}
		}
	}
	update(){
		if(this.self != null){
			this.checkActive()
			this.dragObject()

			this.drawGizmos()
		}
	}
}
var activecell = new ActiveCell() // Global variable to storage activated cell

class Cell{
	constructor(dropobject,x,y,width,height){
		this.id = parseInt(10**16*Math.random())

		this.content = dropobject

		this.amount = 0
		this.max = 20

		this.x = x
		this.y = y

		this.width = width
		this.height = height
	}
	isActivated(by="click"){
		let check
		if(by=="click"){check = mouse.isClicked}
		if(by=="press"){check = mouse.isPressed}
		if(check){
			if(mouse.x > this.x-this.width/2 && mouse.x < this.x+this.width/2){
			if(mouse.y > this.y-this.height/2 && mouse.y < this.y+this.height/2){
				return true
			}
			}
		}	
		return false
	}
	activate(){
		if(mouse.isPressed){ // Activate by Press Mouse (mousedown)
		if(this.isActivated("press")){
			if(activecell.self == null){
				activecell.self = this
			}
		}
		}

		if(mouse.isClicked){ // Deactivate by Click Mouse (mouseup)
		if(this.isActivated("click")){
			activecell.prev = activecell.self
			activecell.self = this
		}
		}
	}
	drawGizmos(){
		ctx.strokeStyle = "grey"
		ctx.strokeRect(this.x-this.width/2, this.y-this.height/2, this.width, this.height)
		if(this.content != null){
			let gap = 15
			ctx.strokeStyle = "red"
			ctx.strokeRect(this.x-this.width/2+gap, this.y-this.height/2+gap, this.width-gap*2, this.height-gap*2)

			// Write amount of objects
			ctx.font = "15px Roboto"
			ctx.fillStyle = "black"
			ctx.fillText(`${this.amount}`, this.x+12, this.y+19)	
		}
	}
	update(){
		this.activate()
	}
}
