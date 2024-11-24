class ActiveCell{
	constructor(){
		this.self = null
	}
	drawGizmos(){
		let gap = 5
		ctx.strokeStyle = 'blue'
		if(this.self != null){
			ctx.strokeRect(this.self.x-this.self.width/2+gap,this.self.y-this.self.height/2+gap,
						   this.self.width-gap*2,this.self.height-gap*2)
		}
	}
	checkActive(){ // If mouse clicked out of any cell active cell must be equal to null
		if(mouse.isClicked){
			if(!this.self.isActive){
				this.self = null
			}
		}
	} 
	update(){
		if(this.self != null){
			this.drawGizmos()
		}
	}
}
var activecell = new ActiveCell() // Global variable to storage activated cell

class Cell{
	constructor(dropobject,x,y,width,height){
		this.content = dropobject

		this.amount = 0
		this.max = 20

		this.x = x
		this.y = y

		this.width = width
		this.height = height

		this.isActive = false // It will be activated when player will click on it
	}
	isActivated(){
		if(mouse.isClicked){
			if(mouse.x > this.x-this.width/2 && mouse.x < this.x+this.width/2){
			if(mouse.y > this.y-this.height/2 && mouse.y < this.y+this.height/2){
				return true
			}
			}
		}	
		return false
	}
	activate(){
		if(mouse.isClicked){
		if(this.isActivated()){
			this.isActive = true
			activecell.self = this
		}else{
			this.isActive = false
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
