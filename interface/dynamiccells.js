class DynamicCells{ // Part of Inventory
	initCells(){
		let gap = 5
		for(let i=0;i<this.limit;i++){
			this.cells.push(new Cell(null,
									 this.x-this.width*parseInt(this.limit/2)-gap*parseInt((this.limit-1)/2)+i*this.width+i*gap,
									 this.y,
									 this.width,
									 this.height))
		}
	}
	lockDrag(){ // Lock drag because it is other type of cell (Out of Inventory)
		for(let c in this.cells){
			this.cells[c].drag.isLock = true
		}
	}
	constructor(x,y){
		this.cells = []
		this.limit = 3 // limit max capacity

		// Size of every cell
		this.width = 50
		this.height = 50

		// Position of all cells
		this.x = x
		this.y = y

		// Initialize Cells
		this.initCells()

		this.isLock = false // Lock Game Actions for its
		this.isBackground = false // Switch to show up background
	}
	findEmptyCell(){
		for(let c in this.cells){
			if(this.cells[c].content == null){
				return this.cells[c]
			}
		}
	}
	findCell(name){
		for(let c in this.cells){
			if(this.cells[c].content != null){
			if(this.cells[c].content.name == name){
				return this.cells[c]
			}
			}
		}
	}
	drawGizmos(){
		for(let c in this.cells){
			this.cells[c].drawGizmos()
		}
	}
	drawItems(){
		for(let c in this.cells){
			this.cells[c].drawDropObject()
		}
	}
	drawTookDropObject(){ // If player took object it will be shown on tongue
		if(mouse.isPressed){
		if(activecell.self != null && activecell.self.content != null){
			for(let c in this.cells){
				if(this.cells[c].content!=null){
				if(this.cells[c].content.id == activecell.self.content.id){
					let tmp = this.cells[c].content
					ctx.drawImage(tmp.Image, tongue.self.x-tmp.width/2, tongue.self.y-tmp.height/2, 
											 tmp.width, tmp.height)
					return
				}
				}
			}
		}
		}
	}
	drawBackground(){
		if(this.isBackground){
			let gap = 5
			let width = this.width*this.cells.length+gap*(this.cells.length-1)+gap*3
			let height = this.height+gap*2
			ctx.fillStyle = "rgba(0,0,0,0.12)"
			ctx.fillRect(this.x-width/2, this.y-height/2, width, height)
		}
	}	
	update(){
		this.drawBackground()
		this.drawTookDropObject()
		if(!this.isLock){
			for(let c in this.cells){this.cells[c].update()}
		}else{
			this.drawGizmos()
			this.drawItems()
		}
	}
}