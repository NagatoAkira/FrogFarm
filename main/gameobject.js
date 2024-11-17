class GameObject{
	constructor(x,y,width,height,image_src){
		this.x = x
		this.y = y

		this.width = width
		this.height = height

		this.Image = new Image()
		this.Image.src = image_src

		scene.gameobjects.push(this)
		camera.gameobjects.push(this)
	}
	drawGizmos(){
		ctx.strokeStyle = "green"
		ctx.strokeRect(this.x-this.width/2, this.y-this.height/2, this.width, this.height)
	}
	update(){
		this.drawGizmos()
	}
}