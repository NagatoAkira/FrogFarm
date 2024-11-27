class Inventory{
	initCells(){
		let width,height
		width = this.params.cell.width
		height = this.params.cell.height
		let w,h,gap
		w = 3
		h = 3
		gap = 5
		for(let i=0; i<w; i++){
		for(let j=0; j<h; j++){
			this.cells.push(new Cell(null,
							this.x-parseInt(w/2)*width-parseInt(w/2)*gap+i*width+i*gap-120,
							this.y-parseInt(h/2)*height-parseInt(h/2)*gap+j*height+j*gap+30,
							width,height))
		}
		}
	}
	constructor(){
		this.cells = []
		this.limit = 9 // limit max capacity
		
		// Position of all inventory
		this.x = window.innerWidth/2
		this.y = window.innerHeight/2

		// Size of Every Cell
		this.params = {cell:{width:50, height:50}}
		// Size of Inventory
		this.width = 450
		this.height = 250

		// Visibility
		this.isVisible = false

		this.initCells()
		this.dynamiccells = new DynamicCells(window.innerWidth/2, window.innerHeight-50)
		this.dynamiccells.lockDrag() // Lock Drag Operations
		this.copy_dynamiccells = new DynamicCells(this.x-120, this.y-85)


		// Buttons
		this.buttons = {split: new Button(this.x+this.width/2-70, this.y+30, 100, 45, "Split"),
						collect: new Button(this.x+this.width/2-180, this.y+30, 100, 45, "Collect"),
						use: new Button(this.x+this.width/2-180, this.y+85, 100, 45, "Use"),
						delete: new Button(this.x+this.width/2-70, this.y+85, 100, 45, "Delete")}

		// Showup DropObject Descrption
		this.dropObjectDescription = new Cell(null, this.x+this.width/2-125, this.y-this.height/2+53,60,60)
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
	add(drpobj){ // drpobj = DropObject
	let cell = this.dynamiccells.findCell(drpobj.name)
	cell = cell!=null ? cell : this.findCell(drpobj.name)
	if(cell != null){
		if(cell.amount < cell.max){
			cell.amount++
			return
		}

	}
	
	cell = this.dynamiccells.findEmptyCell()
	cell = cell!=null ? cell : this.findEmptyCell()
	cell.content = drpobj
	cell.amount++
	}
	drawGizmos(){
		//ctx.fillStyle = "rgba(0,0,0,0.3)"
		ctx.fillStyle = "rgb(220,220,220)"
		ctx.fillRect(this.x-this.width/2, this.y-this.height/2, this.width, this.height)

		for(let c in this.cells){
			this.cells[c].drawGizmos()
		}

		// Show Drop Object Description
		this.dropObjectDescription.drawGizmos() 
	}
	syncDynamicCells(){
		if(this.isVisible && !this.dynamiccells.isLock){
			for(let c in this.dynamiccells.cells){
				this.copy_dynamiccells.cells[c].content = this.dynamiccells.cells[c].content
				this.copy_dynamiccells.cells[c].amount = this.dynamiccells.cells[c].amount
			}	
		}
		if(this.isVisible){
			for(let c in this.dynamiccells.cells){
				this.dynamiccells.cells[c].content = this.copy_dynamiccells.cells[c].content
				this.dynamiccells.cells[c].amount = this.copy_dynamiccells.cells[c].amount
			}
		}
		this.dynamiccells.isLock = this.isVisible
	}
	updateDropObjectDescription(){
		if(activecell.self != null && activecell.self.content != null){
			this.dropObjectDescription.content = activecell.self.content
			this.dropObjectDescription.amount = activecell.self.amount
		}else{
			this.dropObjectDescription.content = null
		}
	}
	update(){
		// Update Dynamic Cells
		this.dynamiccells.update()
		
		if(this.isVisible){
			// Update Drop Object Description
			this.updateDropObjectDescription()
			// Update Cells
			this.drawGizmos()
			for(let c in this.cells){
				this.cells[c].update()
			}
			this.copy_dynamiccells.update()

			// Update Buttons
			for(let btn in this.buttons){
				this.buttons[btn].update()
			}
		}

		this.syncDynamicCells()

		activecell.update()

		if(buttons.openInventory.isActivated()){
			this.isVisible = !this.isVisible
		} 
	}
}