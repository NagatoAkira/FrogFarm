class Inventory{
	initCells(){
		let w,h,gap
		w = 3
		h = 3
		gap = 5
		for(let i=0; i<w; i++){
		for(let j=0; j<h; j++){
			this.cells.push(new Cell(null,
							this.x-w/2*this.width-w/2*gap+i*this.width+i*gap,
							this.y-h/2*this.height-h/2*gap+j*this.height+j*gap,
							this.width,this.height))
		}
		}
	}
	constructor(){
		this.cells = []
		this.limit = 9 // limit max capacity
		
		// Position of all inventory
		this.x = 0
		this.y = 0

		// Size of Every Cell
		this.width = 50
		this.height = 50

		// Visibility
		this.isVisible = false

		this.initCells()
		this.dynamiccells = new DynamicCells()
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
	update(){
		this.dynamiccells.update()
		activecell.update()
	}
}