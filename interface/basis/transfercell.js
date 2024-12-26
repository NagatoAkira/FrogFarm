class TransferCells{
	constructor(){
		// TransferCell has two different cells
		// Input and Output
		this.input = {}
		this.output = {}

		this.receipts = []

		this.time = 0 // Necessary time for full complete one cycle of transfer

		// That (this.active) variable to view current proccesses 
		this.active = {}
		this.active.receipt = null // To view current active receipt in progress

		this.isWork = true // To add more conditions of work out of this class
	}
	addInput(name,cell,condition){
		// Condition to understand what type cells can be into
		// Mostly condtions due to tags
		this.input[name] = {cell:cell, condition:condition}
	}
	addOutput(name,cell){
		this.output[name] = {cell:cell}
	}
	checkConditions(){ // Stop unnecessary actions
		if(mouse.isClicked){
		if(activecell.prev!=null && activecell.self!=null){
		for(let cell in this.input){ // For input cells
			cell = this.input[cell]
			cell.cell.drag.isLock = false
			if(cell.cell.id == activecell.self.id){
			if(!cell.condition){
				cell.cell.drag.isLock = true
			}
			}
		}
		for(let cell in this.output){ // For output cells
			cell = this.output[cell]
			cell.cell.drag.isLock = false
			if(cell.cell.id == activecell.self.id){
				cell.cell.drag.isLock = true 
			}
		}
		}
		}
	}
	addReceipt(name, input, output, time){ 
	// Example for variable 'input': {'name of input cell':'input drop object', ...}
	// With 'output' we do similar {'name of output cell':'output drop object', ...}
	this.receipts[name] = {input:input, output:output, time:time}
	}
	autoSearchReceipt(){ // Use content of cells and auto find necessary receipt
	for(let receipt in this.receipts){
		receipt = this.receipts[receipt]
		let count = 0
		for(let cell in this.input){
			let inputcontent = this.input[cell].cell.content
			if(inputcontent!=null){
			if(receipt.input[cell] == inputcontent.name){
				count++
			}
			}
		}
		if(Object.keys(receipt.input).length == count){
			return receipt
		}
	}
	}
	transfer(){
	// Define receipt parameters
	let receipt = this.autoSearchReceipt()
	if(receipt==null){ // Check available of transfer
		this.active.receipt = null
		this.time = 0
	}
	
	this.active.receipt = receipt
	// Wait before transformation
	if(this.active.receipt!=null){
		if(this.time==0){
			this.time = this.active.receipt.time
		}
		console.log(this.time)
		this.time--
	}
	// Activate transfer
	if(this.active.receipt!=null && this.time <= 0){
		let receipt = this.active.receipt
		for(let name in receipt.output){
			this.output[name].cell.amount++
			// Test Variant of Carft System
			this.output[name].cell.content = DropObjectLib.read(receipt.output[name],null,null) // Attention: swap it and add craft system
		}
		for(let name in receipt.input){
			this.input[name].cell.amount--
			if(this.input[name].cell.amount<=0){
				this.input[name].cell.content = null
			}
		}
		// Restore Data
		this.active.receipt = null
		this.time = 0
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

		if(this.isWork){
			this.transfer()
		}
	}
}