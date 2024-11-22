class DropObject{
	constructor(x,y,width,height,image){
		this.x = x
		this.y = y

		this.width = width
		this.height = height

		this.Image = new Image()
		this.Image.src = image

		scene.dropobjects.push(this)
		camera.dropobjects.push(this)
	}
	drawGizmos(){
		ctx.strokeStyle = 'blue'
		ctx.strokeRect(this.x-this.width/2, this.y-this.height/2, this.width, this.height)
	}
	draw(){
		ctx.drawImage(this.Image, this.x-this.width/2, this.y-this.height/2, this.width, this.height)
	}
	update(){
		this.drawGizmos()
	}
}