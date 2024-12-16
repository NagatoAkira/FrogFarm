// Listener of every structure to interact without interface needs 
// (drop object from structure without linear interaction)
class DropInteract{ // Only by tongue 
	constructor(content, time){
		this.content = [] // Input can be only DropObject
		content == null ? null:this.content.push(content)

		this.time = time==null ? 0:time // Time after drop object will be dropped
		this.recharge = time // later we recharge timer in given number
	}
	add(content){
		this.content.push(content)
	}
	drop(){
		if(this.time > 0){
			this.time--
		}else{
			for(let drop in this.content){
				this.content[drop].isVisible = true
			}
		}
	}
	recharge(){
		this.time = this.recharge
	}
	update(){
		this.drop()
	}
}