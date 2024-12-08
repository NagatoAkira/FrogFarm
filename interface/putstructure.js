class PutStructure{
	constructor(structure){
		this.structure = structure

		this.progressCircle = {radius:20, width:5, progress:0}
		this.progressCircle.isPressed = false

		// The nearest object in scene
		this.nearestGameObject = null
		this.accessToPut = false // Access to put structure

		// It is similar parameter but needed for aestetic needs
		this.isPutAestetic = false
	}
	move(){
		// This method has more code for aestetic needs
		let tmp = {x:this.structure.self.x, y:this.structure.self.y}

		// First take of structure
		if(!this.isPutAestetic){
			this.structure.self.x = mouse.x
			this.structure.self.y = mouse.y
		}
		// After click transition to another way to put it
		if(mouse.isClicked){
			this.isPutAestetic = true
		}
		// Finally it will work everytime after...
		if(mouse.isPressed){
		if(this.isPutAestetic){
			this.structure.self.x = mouse.x
			this.structure.self.y = mouse.y
		}
		tmp = (tmp.x-this.structure.self.x==0 &&
		   	   tmp.y-this.structure.self.y==0)
		this.progressCircle.isPressed = tmp
		}else{
		this.progressCircle.isPressed = false	
		}
	}
	findNearbyGameObject(){ // This method search the nearest object to this structure
		if(this.structure == null){return} // If there isn't structure cancel operation
		let near = scene.render[0] // temporary variable for storage current the nearest game object
		let str = this.structure.self // Putting structure
		for(let rnd in scene.render){
			rnd = scene.render[rnd]
			if(rnd.name == "tongue"){continue}
			if(getDistance(str.x,str.y,rnd.x, rnd.y) < getDistance(str.x,str.y,near.x,near.y)){
				near = rnd 
			}
		}
		return near				
	}
	getAccessToPut(){ // This method check objects around before putting structure
		// and give this access to put into this.nearestGameObject.collisionState
		this.nearestGameObject = this.findNearbyGameObject()
		if(this.nearestGameObject != null){
			this.accessToPut = !this.nearestGameObject.detectCollisionState(this.structure.self)	
		}
	}	
	put(){
		if(!this.accessToPut){
			return
		}

		if(this.progressCircle.progress > 100){
			this.structure.isPut = true
			this.structure.put()
			this.structure = null
		}
		if(this.progressCircle.isPressed){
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
		ctx.fillRect(self.x-self.width/2, self.y-self.height/2, self.width, self.height)

		ctx.globalAlpha = 1
	}
	update(){
		if(this.structure!=null){
		this.drawGizmos('green')
		this.drawProgressCircle()

		this.move()
		this.put()

		this.getAccessToPut() // Get access to put game object 
		}
	}
}
class Structure{
	constructor(x,y,width,height,image){
		// Before putting we will storage all data there
		this.self = {x:x,y:y,width:width,height:height}
		this.image = new Image()
		this.image.src = image==null ? '' : image 

		// It works only once after we put that structure after it won't available
		// Try to don't use this parameter double because it created for one use
		this.isPut = false
	}
	put(){
		// After putting all data will transform to GameObject
		if(this.isPut!=null && this.isPut){
			this.self = new GameObject(this.self.x, this.self.y,
									   this.self.width, this.self.height)
			this.self.collision.type = 'square'
			//{self:{path:this.image.src,x:0,y:0}}
			this.isPut = null
		}
	}
	update(){ // Hint: Add all structures in one list as gameobject in future
		this.put()
	}
}

var putstructure = new PutStructure()