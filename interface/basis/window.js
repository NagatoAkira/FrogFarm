class Window{
	constructor(x,y,width,height,elements){
		this.id = parseInt(10**16*Math.random())

		this.x = x
		this.y = y

		this.width = width
		this.height = height

		// Every element must have method 'update'
		this.elements = elements

		this.isVisible = false
		this.isLock = false
	}
	drawGizmos(){
		ctx.fillStyle = 'rgb(240,240,240)'
		ctx.fillRect(this.x-this.width/2, this.y-this.height/2, this.width, this.height)
		ctx.stokrStyle = 'blue'
		ctx.strokeRect(this.x-this.width/2, this.y-this.height/2, this.width, this.height)
	}
	update(){
		if(this.isVisible){
			this.drawGizmos()
			if(this.elements!=null){
			for(let e in this.elements){
				if(this.elements[e]!=null){
				this.elements[e].update()
				}
			}
			}
		}
	}
}