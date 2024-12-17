// Listener of every structure to interact without interface needs 
// (drop object from structure without linear interaction)
class DropInteract{ // Only by tongue 
	constructor(content, time){
		this.content = [] // Input can be only DropObject
		content == null ? null:this.content.push(content)

		this.time = time==null ? 0:time // Time after drop object will be dropped
		this.max = time // later we recharge timer in given number

		this.circle = {}
		this.circle.radius = 25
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
	drawProgressCircle(){
		ctx.strokeStyle = 'blue'
		ctx.beginPath()
		ctx.arc(mouse.x, mouse.y,this.circle.radius, Math.PI*1.5, Math.PI*1.5+this.time/this.max*Math.PI*2)
		ctx.stroke()
		ctx.closePath()
	}
}