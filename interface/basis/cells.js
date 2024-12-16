class ActiveCell{
	constructor(){
		this.self = null // Start activated cell (press)
		this.prev = null // End activated cell (click) 
		 
		this.drag = {}
		this.drag.timerbeforeShowPressedObject = new FrameTimer(10) // Timer to draw kept object
		this.drag.isPressed = false
		this.drag.isWork = true // This varibale needed to control content of cell
	}
	drawGizmos(){
		let gap = 5
		ctx.strokeStyle = 'blue'
		if(this.self != null){
			ctx.strokeRect(this.self.x-this.self.width/2+gap,this.self.y-this.self.height/2+gap,
						   this.self.width-gap*2,this.self.height-gap*2)
		}
		// Draw Pressed Drag Operation
		if(this.self!=null && !this.self.drag.isLock){
		if(this.drag.isPressed){
			if(this.self.content != null){
				let gap

				if(this.self.content.Image.src != ''){
					gap = 5
					ctx.drawImage(this.self.content.Image, mouse.x-this.self.width/2+gap, mouse.y-this.self.height/2+gap, 
							   	  this.self.width-gap*2, this.self.height-gap*2)
				}

				gap = 15
				ctx.strokeStyle = "red"
				ctx.strokeRect(mouse.x-this.self.width/2+gap, mouse.y-this.self.height/2+gap, 
							   this.self.width-gap*2, this.self.height-gap*2)
			}
		}
		}
	}
	checkActive(){ // If mouse clicked onto place where no cells
		if(mouse.isClicked){
			// Clear active cell if click was out of any cell
			if(!this.self.isActive.by.click){
				this.self = null
				this.prev = null
			}
		}
	}
	checkDragPress(){ // Register Dragged Object with Pressed mouse
		if(mouse.isPressed){
			if(this.self != null){
			if(this.drag.timerbeforeShowPressedObject.max <= this.drag.timerbeforeShowPressedObject.frames &&
			   this.self.isActive.by.press)
			{
				this.drag.isPressed = true
			}
			}
		}else{
			this.drag.timerbeforeShowPressedObject.recharge()
			this.drag.isPressed = false
		}
		this.drag.timerbeforeShowPressedObject.activate()
	}
	dragObject(){
		if(this.drag.isWork){ // Comfirm drag object to another cell
		if(this.self!=null && !this.self.drag.isLock){
		if(mouse.isClicked){ // Drag Objects with click
		if(this.self!=null && this.prev!=null){
		if(this.self.id != this.prev.id){
			if(this.prev.content != null && this.self.content != null){ 
					if(this.prev.content.name == this.self.content.name){ // If drag into cell with same object
						if(this.drag.isPressed){ // If mouse pressed swap all objects from cells
							
							let rem = this.self.add(this.prev.amount)
							if(rem > 0){
								this.prev.amount = rem
							}else{
								this.prev.substruct(this.prev.amount)
							}
							//this.prev = null
							this.self = null
							return
						}
						this.prev.substruct(1)
						this.self.add(1)
	
						//this.prev = null
						this.self = null
					}
				}
			else
			if(this.prev.content != null && this.self.content == null){ // If drag into empty cell
					if(this.drag.isPressed){ // If mouse pressed swap all objects from cells
						this.self.content = this.prev.content
						this.self.amount = this.prev.amount
						this.prev.content = null
						this.prev.amount = 0
						//this.prev = null
						this.self = null
						return
					}
					this.self.content = this.prev.content
					this.prev.amount--
					this.self.amount++
					if(this.prev.amount <= 0){
						this.prev.amount = 0
						this.prev.content = null
					}
					//this.prev = null
					this.self = null
				}	
		}
		}
		}
		}
		}
	}
	update(){
		if(this.self != null){
			this.checkActive()

			this.dragObject()
			this.checkDragPress()

			this.drawGizmos()
		}
	}
}
var activecell = new ActiveCell() // Global variable to storage activated cell

class Cell{
	constructor(dropobject,x,y,width,height){
		this.id = parseInt(10**16*Math.random())

		this.content = dropobject // Self Drop Object which was catched

		this.amount = 0 // Current amount of Drop Object in one cell
		this.max = 20 // Max amount of object in one cell

		// Position
		this.x = x
		this.y = y

		// Size
		this.width = width
		this.height = height

		this.isActive = {by:{press:false, click:true}} // Register operations: press and click
		this.isOverlap = false

		// Drag Operations
		this.drag = {}
		this.drag.isLock = false
	}
	add(amount){ // Add amount and return ramainder 
		if(amount+this.amount > this.max){
			this.amount = this.max
			return amount+this.amount-this.max
		}else{
			this.amount += amount
			return 0
		}
	}
	substruct(amount){ // Subtract given amount and return it
		if(amount < this.amount){
			this.amount -= amount
			return amount
		}else{
			this.amount = 0
			this.content = null
			return this.amount
		}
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
	isOverlapped(){ // If mouse overlap button
		if(mouse.x > this.x-this.width/2 && mouse.x < this.x+this.width/2){
		if(mouse.y > this.y-this.height/2 && mouse.y < this.y+this.height/2){
			return true
		}
		}
		return false
	}
	activate(){
		if(mouse.isPressed){ // Activate by Press Mouse (mousedown)
		if(this.isActive.by.press){
			if(activecell.self == null){
				activecell.self = this
			}
		}
		}

		if(mouse.isClicked){ // Deactivate by Click Mouse (mouseup)
		if(this.isActive.by.click){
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
			//ctx.font = "15px Roboto"
			ctx.fillStyle = "black"
			ctx.fillText(`${this.amount}`, this.x+this.width/2-11, this.y+this.height/2-5)	
		}
	}
	drawOverlap(state=this.isActive, color = 'black'){ // Draw Light if mouse overlap button
		if(state){
			ctx.globalAlpha = 0.3
			ctx.fillStyle = color
			ctx.fillRect(this.x-this.width/2, this.y-this.height/2,this.width,this.height)
			ctx.globalAlpha = 1
		}
	}
	drawDropObject(){
		if(this.content != null){
			if(this.content.Image != null && this.content.Image.src != null){
				ctx.drawImage(this.content.Image, this.x-this.width/2, this.y-this.height/2, this.width, this.height)
			}
		}
	}
	update(){
		// To define bool variables in this.isActive
		this.isActive.by.click = this.isActivated("click")
		this.isActive.by.press = this.isActivated("press")
		this.isOverlap = this.isOverlapped() 

		this.drawDropObject()
		this.drawGizmos()
		this.drawOverlap(this.isOverlap, 'white') // If mouse overlap cell draw overlap

		this.activate()
	}
}