class Window{
	constructor(x,y,width,height,elements){
		this.x = x
		this.y = y

		this.width = width
		this.height = height

		// Every element must have method 'update'
		this.elements = elements

		this.isVisible = false
	}
	drawGizmos(){
		ctx.fillStyle = 'rgb(240,240,240)'
		ctx.filleRect(this.x-this.width/2, this.y-this.height/2, this.width, this.height)
		ctx.stokrStyle = 'blue'
		ctx.strokeRect(this.x-this.width/2, this.y-this.height/2, this.width, this.height)
	}
	update(){
		if(this.isVisible){
			this.drawGizmos()
			for(let e in this.elements){
				this.elements[e].update()
			}
		}
	}
}