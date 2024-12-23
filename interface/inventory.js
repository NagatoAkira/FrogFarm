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
		this.prev = {x:this.x, y:this.y} // Previous position to set anchor point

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
		this.dynamiccells.isBackground = true // Show background
		this.copy_dynamiccells = new DynamicCells(this.x-120, this.y-85)

		// Add operations buttons for Inventory
		this.buttons = new InventoryButtons(this.x,this.y,this.width,this.height,
											this.copy_dynamiccells.cells,this.cells) // input copy of Dynamic Cells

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

			let x,y
			x = this.dropObjectDescription.x
			y = this.dropObjectDescription.y

			let len = ctx.measureText(activecell.self.content.name).width
			ctx.fillText(activecell.self.content.name, x-len/2, y+this.dropObjectDescription.height-5)
		}else{
			this.dropObjectDescription.content = null
		}
		this.dropObjectDescription.drawDropObject() 
	}
	setAnchors(){ // To make following elements to inventory position
		function setAnchorPoint(element,_this){
			element.x -= _this.prev.x
			element.y -= _this.prev.y

			element.x += _this.x
			element.y += _this.y
		}

		setAnchorPoint(this.dropObjectDescription,this)
		for(let c in this.cells){
			setAnchorPoint(this.cells[c],this)
		}
		for(let c in this.copy_dynamiccells.cells){
			setAnchorPoint(this.copy_dynamiccells.cells[c],this)
		}
		for(let btn in this.buttons.buttons){
			setAnchorPoint(this.buttons.buttons[btn],this)
		}

		this.prev.x = this.x
		this.prev.y = this.y
	}
	update(){
		// Update Dynamic Cells
		this.dynamiccells.update()
		
		if(this.isVisible){
			// Update Cells
			this.drawGizmos()
			// Update Drop Object Description
			this.updateDropObjectDescription()
			
			for(let c in this.cells){
				this.cells[c].update()
			}
			this.copy_dynamiccells.update()

			this.buttons.update()
		}

		this.setAnchors()
		this.syncDynamicCells()
	}
}

class InventoryButtons{// It is addition to Inventory to add operation buttons
	constructor(x,y,width,height,dynamiccells, staticcells){ // static cells are all other cells in inventory and future structures
		// Static cells equal to usual cells in Inventory
		// Cells of Inventory (dynamic cells, static cells)

		this.x = x
		this.y = y

		this.width = width
		this.height = height

		this.cells = []
		for(let c in dynamiccells){
			this.cells.push(dynamiccells[c])
		}
		for(let c in staticcells){
			this.cells.push(staticcells[c])
		}
		

		// Buttons
		this.buttons = {split: new Button(this.x+this.width/2-70, this.y+30, 100, 45, "Split"),
						collect: new Button(this.x+this.width/2-180, this.y+30, 100, 45, "Collect"),
						use: new Button(this.x+this.width/2-180, this.y+85, 100, 45, "Use"),
						delete: new Button(this.x+this.width/2-70, this.y+85, 100, 45, "Delete")}

	}
	findEmptyCell(){
		for(let c in this.cells){
			if(this.cells[c].content == null){
				return this.cells[c]
			}
		}
	}
	findCell(name,id=-1){
		for(let c in this.cells){
			if(this.cells[c].content != null){
			if(this.cells[c].content.name == name){
				if(this.cells[c].id == id){continue}
				return this.cells[c]
			}
			}
		}
	}
	split(){ // Split object between two cells equally
		if(this.buttons.split.isActive.by.click){
		if(activecell.self != null){
			let amount = activecell.self.amount // Amount of Active Cell
			if(amount < 2){return}
			let cell = this.findEmptyCell()
			if(cell==null){cell = this.findCell(activecell.self.content.name,activecell.self.id)}
			if(cell==null){return}

			amount = amount%2==0? amount/2 : Math.floor(amount/2)
			let c1,c2
			c1 = activecell.self.amount - amount
			c2 = amount
			
			if(c2+cell.amount > cell.max){
				cell.amount += cell.max - cell.amount
				activecell.self.amount -= cell.max - cell.amount
				return
			}

			cell.content = activecell.self.content
			cell.amount = c2
			activecell.self.amount = c1
		}
		}
	}
	collect(){
		if(this.buttons.collect.isActive.by.click){
		if(activecell.self != null){
			let active = activecell.self
			
			for(let c in this.cells){
				if(this.cells[c].content == null || this.cells[c].id==active.id){continue}
				if(active.amount >= active.max){
					return
				}
				if(this.cells[c].content.name == active.content.name){
					if(this.cells[c].amount+active.amount <= active.max){
						active.amount += this.cells[c].amount
						this.cells[c].content = null
						this.cells[c].amount = 0
					}else{
						active.amount += active.max - active.amount
						this.cells[c].amount -= active.max - active.amount
					}
				}
			}
		}
		}
	}
	delete(){
		if(this.buttons.delete.isActive.by.click){
		if(activecell.self != null){
			activecell.self.content = null
			activecell.self.amount = 0
		}
		}
	}
	use(){
		if(this.buttons.use.isActive.by.click){
		if(activecell.self != null){
			if(activecell.self.content != null && activecell.self.content.tag == "food"){
				energybar.energy+=activecell.self.content.energy
				activecell.self.amount--
				if(activecell.self.amount <= 0){
					activecell.self.content = null
					activecell.self.amount = 0
				}
			}
		}
		}
	}
	setClickable(){
		// Now only for 'use' button
		this.buttons.use.isClickable = false
		if(activecell.self!=null){
			if(activecell.self.content != null){
				this.buttons.use.isClickable = activecell.self.content.isUseable
			}
		}
	}
	update(){
		// Update Buttons
		for(let btn in this.buttons){
			this.buttons[btn].update()
		}
		if(mouse.isClicked){
			this.split()
			this.collect()
			this.delete()
			this.use()
		}
		this.setClickable()
	}
}