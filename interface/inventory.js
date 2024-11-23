class Inventory{
	constructor(){
		this.cells = {}
		this.limit = 9 // limit max capacity

		this.activecells = new ActiveCells()
	}
	add(obj){ // obj = DropObject
	
	let cells = this.activecells.cells.length >= this.activecells.limit ? this.cells : this.activecells.cells
	if(cells[obj.name] != null){
		if(cells[obj.name].amount < 20){
			cells[obj.name].amount++
		}
	}else{
		if(cells.length <= this.limit+this.activecells.limit){
			return
		}
		cells[obj.name] = {amount:1,object:obj}
	}
	}
	update(){
		this.activecells.update()
	}
}