class FuelCell{
	constructor(cell){
		this.cell = cell

		this.time = 0
		this.max = 1

		this.receipts = {}
	}
	addReceipt(name,time){ // Add object that must be marked as fuel
		let receipt = DropObjectLib.read(name, null, null)
		if(receipt!=null){
			this.receipts[name] = time
		} 
	}
	checkFuel(){ // Check content and is it fuel type
		if(this.cell == null || this.cell.content == null){return}
		let time = this.receipts[this.cell.content.name]
		if(time!=null && this.time==0){
			this.cell.substruct(1)
			this.time = time
			this.max = time
		}
	}
	update(){
		this.cell.update()
		this.checkFuel()

		// Use timer when it is filled
		if(this.time!=0){
			this.time--
		}
	}
}