class DropObject{
	constructor(name,x,y,width,height,speed,image){
		this.id = 10**16*Math.random()

		this.name = name
		this.tag = [] // tags to define it functionals further

		this.x = x
		this.y = y

		this.width = width
		this.height = height

		this.Image = new Image()
		this.Image.src = image!=null ? image : ''

		this.dropTimer = new FrameTimer(20)
		this.speed = speed // speed of fall

		this.isCatched = false // Catched by Tongue
		this.isVisible = false

		this.isUseable= false // If this object can be used there must be true

		// This variable will clear this gameobject from all sources
		// It activates in scene and camera objects
		this.isDestroyed = false 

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
		if(this.dropTimer.frames == this.dropTimer.max-1){return}

		let product = (this.dropTimer.frames/this.dropTimer.max)/((this.dropTimer.max+1)/2) 
		this.x += product * dir * camera.scale
		this.y += (product*dir)**2 * camera.scale

		
		this.dropTimer.activate()
	}
	catch(){ // Catched by tongue
		if(this.isVisible){
		// Register Catching 	
		if(tongue.catchedDropObject == null){
		if(!this.isCatched && getDistance(tongue.self.x,tongue.self.y,this.x, this.y) < tongue.speed){
			this.isCatched = true
			tongue.catchedDropObject = this
		}
		}
		// Move with tongue 
		if(tongue.catchedDropObject != null && tongue.catchedDropObject.id == this.id){
		if(this.isCatched){
			if(getDistance(player.self.x, player.self.y, this.x, this.y) < tongue.speed){
				this.isVisible = false
				tongue.catchedDropObject = null
				inventory.add(this)
			}
			this.x = tongue.self.x
			this.y = tongue.self.y
		}
		}
		}
	}
	reload(x,y){ // Reload parameters to repeat drop
		this.x = x
		this.y = y
		this.isCatched = false
		this.dropTimer.recharge()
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