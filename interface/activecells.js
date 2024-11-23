class ActiveCells{ // Part of Inventory
	constructor(){
		this.cells = {}
		this.limit = 3 // limit max capacity

		// Size of every cell
		this.width = 50
		this.height = 50

		// Position of all cells
		this.x = window.innerWidth/2
		this.y = window.innerHeight-this.height
	}
	drawGizmos(){
		let outtergap = 5
		ctx.strokeStyle = 'grey'
		for(let i=0; i<this.limit; i++){
			ctx.strokeRect(this.x-this.limit/2*this.width-outtergap*this.limit+i*this.width+i*outtergap, this.y-this.height/2, this.width, this.height)
		}
		let innergap = 5
		ctx.strokeStyle = 'blue'
		for(let i=0; i<Object.keys(this.cells).length; i++){
			ctx.strokeRect(this.x-this.limit/2*this.width-outtergap*this.limit+i*this.width+i*outtergap+innergap, 
						   this.y-this.height/2+innergap, this.width-innergap*2, this.height-innergap*2)
		}
	}	
	update(){
		this.drawGizmos()
	}
}