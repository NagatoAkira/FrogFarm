class DropObject{
	constructor(name,x,y,width,height,speed,image){
		this.name = name

		this.x = x
		this.y = y

		this.width = width
		this.height = height

		this.Image = new Image()
		this.Image.src = image

		this.dropTimer = new FrameTimer()
		this.speed = speed // speed of fall

		this.isCatched = false // Catched by Tongue
		this.isVisible = false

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
	animate(dir=1){ // Animate fall of object
		this.x += (1-this.dropTimer.frames/20)**2 * dir * 0.5
		this.y += (1-this.dropTimer.frames/20)**2 * Math.abs(dir) 
		this.dropTimer.activate(20)
	}
	catch(){ // Catched by tongue
		if(this.isVisible){
		if(!this.isCatched && getDistance(tongue.self.x,tongue.self.y,this.x, this.y) < tongue.speed){
			this.isCatched = true
		}
		if(this.isCatched){
			if(getDistance(player.self.x, player.self.y,this.x, this.y) < tongue.speed){
				this.isVisible = false
				inventory.add(this)
			}
			this.x = tongue.self.x
			this.y = tongue.self.y
		}
		}
	}
	update(){
		if(this.isVisible){
			this.draw()
			this.drawGizmos()
			this.animate(this.speed)
			this.catch()
		}
	}
}