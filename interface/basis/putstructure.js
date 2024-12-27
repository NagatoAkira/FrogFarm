class PutStructure{
	constructor(structure){
		this.structure = structure

		this.progressCircle = {radius:20, width:5, progress:0}

		// The nearest object in scene
		this.nearestGameObject = null
		this.accessToPut = false // Access to put structure
	}
	move(){
		this.structure.self.x = mouse.x
		this.structure.self.y = mouse.y
	}
	findNearbyGameObject(){ // This method search the nearest object to this structure
		let near = scene.render[0] // temporary variable for storage current the nearest game object
		let str = this.structure.self // Putting structure
		for(let rnd in scene.render){
			rnd = scene.render[rnd]
			if(rnd.name == "tongue"){continue}
			if(!rnd.isVisible){continue}
			if(getDistance(str.x,str.y,rnd.x, rnd.y) < getDistance(str.x,str.y,near.x,near.y)){
				near = rnd 
			}
		}
		return near				
	}
	getAccessToPut(){ // This method check objects around before putting structure
		// and give this access to put into this.nearestGameObject.collisionState
		this.nearestGameObject = this.findNearbyGameObject()
		if(this.nearestGameObject != null && this.nearestGameObject.id != this.structure.self.id){
			this.accessToPut = !this.nearestGameObject.detectCollisionState(this.structure.self)	
		}
	}	
	put(){
		if(!this.accessToPut){
			return
		}
		if(this.progressCircle.progress > 100){
			this.structure.put()
			this.structure = null

			this.progressCircle.progress=0
		}
		if(this.structure!=null && mouse.isPressed){
			let step = 5
			this.progressCircle.progress+=step
		}else{
			this.progressCircle.progress=0
		}
	}
	drawProgressCircle(){
		if(this.progressCircle.progress){
			let circle = this.progressCircle
			ctx.beginPath()
			ctx.arc(mouse.x,mouse.y,circle.radius,Math.PI*1.5,Math.PI*1.5+(Math.PI*2*this.progressCircle.progress/100))
			ctx.stroke()
			ctx.closePath()
		}
	}
	drawGizmos(color = 'grey'){

		ctx.globalAlpha = 0.35

		if(!this.accessToPut){
			color = 'red'
		}

		let self = this.structure.self
		ctx.fillStyle = color
		ctx.fillRect(self.x-self.width/2*camera.scale, self.y-self.height/2*camera.scale, 
					 self.width*camera.scale, self.height*camera.scale)

		ctx.globalAlpha = 1
	}
	update(){
		if(this.structure!=null){
		this.drawGizmos('green')
		this.drawProgressCircle()

		this.move()

		this.getAccessToPut() // Get access to put game object

		this.put()	
		}
	}
}
class GhostStructure{ // 'Ghost' because it is transition class for put structure 
	constructor(structure){
		// Before putting we will storage all data there
		this.prime = structure
		this.prime.self.isVisible = false

		let self = this.prime.self
		this.self = {x:self.x,y:self.y,
					 width:self.width,height:self.height,
					 image:self.images['self']}
	}
	put(){
		// After putting all data will transform to GameObject
		this.prime.self.x = this.self.x
		this.prime.self.y = this.self.y
		this.prime.self.isVisible = true
		/*
		this.self = new GameObject(this.self.x, this.self.y,
								   this.self.width, this.self.height,
								   images, animations)*/
		//{self:{path:this.image.src,x:0,y:0}}
	}
}