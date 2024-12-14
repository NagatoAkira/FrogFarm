class TransferCells{
	constructor(){
		// TransferCell has two different cells
		// Input and Output
		this.input = {}
		this.output = {}
	}
	addInput(name,cell,condition){
		// Condition to understand what type cells can be into
		// Mostly condtions due to tags
		this.input[name] = {cell:cell, condition:condition}
	}
	addOutput(name,cell){
		this.output[name] = {cell:cell}
	}
	checkConditions(){
		activecell.drag.isWork = true
		if(mouse.isClicked){
		if(activecell.prev!=null && activecell.self!=null){
		for(let cell in this.input){ // For input cells
			cell = this.output[cell]
			if(cell.cell.id == activecell.self.id){
			if(!cell.condition){
				activecell.drag.isWork = false
				return
			}
			}
		}
		for(let cell in this.output){ // For output cells
			cell = this.output[cell]
			if(cell.cell.id == activecell.self.id){
				activecell.drag.isWork = false
				return
			}
		}
		}
		}
	}
	updateAllCells(){
		for(let cell in this.input){
			this.input[cell].cell.update()
		}
		for(let cell in this.output){
			this.output[cell].cell.update()
		}
	}
	update(){
		this.updateAllCells()
		this.checkConditions()
	}
}