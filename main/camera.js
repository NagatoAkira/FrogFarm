class Camera{
	constructor(){
		this.x = canvas.width/2
		this.y = canvas.height/2

		this.scale = 1 // It created to save current scale and don't able player to scale infinitely

		this.gameobjects = []
		this.dropobjects = [] // Collectable objects 
	}
	move(x,y){
		for(let obj in this.gameobjects){
			let gmobj = this.gameobjects[obj]
			gmobj.x += x
			gmobj.y += y
		}
	}
	zoom(scale){
		if(scale==null){return}
		if(scale==1 || scale==0){return}
		// For GameObjects
		for(let obj in this.gameobjects){
			let gmobj = this.gameobjects[obj]
			let vec = getVector(this.x,this.y,gmobj.x, gmobj.y)
			let dist = getDistance(this.x, this.y, gmobj.x, gmobj.y)
			gmobj.x = this.x + dist*vec.x/this.scale*scale
			gmobj.y = this.y + dist*vec.y/this.scale*scale

			gmobj.width = gmobj.width/this.scale*scale
			gmobj.height = gmobj.height/this.scale*scale

			gmobj.circle.radius = gmobj.circle.radius/this.scale*scale

			gmobj.imageScale = this.scale
		}
		// For DropObjects
		for(let obj in scene.dropobjects){
			let drp = scene.dropobjects[obj]
			let vec = getVector(this.x,this.y,drp.x, drp.y)
			let dist = getDistance(this.x, this.y, drp.x, drp.y)
			drp.x = this.x + dist*vec.x/this.scale*scale
			drp.y = this.y + dist*vec.y/this.scale*scale

			drp.width = drp.width/this.scale*scale
			drp.height = drp.height/this.scale*scale
		}
		this.scale = scale
	}
	areaMovement(){ // Area where move player relative camera
		let dist = getDistance(canvas.width/2, canvas.height/2, player.self.x, player.self.y) // Distance between player and area borders
		// Additional limits of borders for visibility of player 
		let limit = (player.self.height>player.self.width ? player.self.height : player.self.width)*1.5
		let radius = 200 // Radius where can be player
		if(dist > radius){
			let vec = getVector(canvas.width/2, canvas.height/2, player.self.x, player.self.y)
			player.self.x = canvas.width/2 + vec.x*(radius-0.09)
			player.self.y = canvas.height/2 + vec.y*(radius-0.09)
		}
		return dist > radius
	}
	playerMovement(){ // Imitate movement around player when itself is moving
		if(this.areaMovement()){
		for(let obj in this.gameobjects){
			let gmobj = this.gameobjects[obj]
			if(gmobj.tag != "player"){
				gmobj.x -= player.velocity.x * player.speed
				gmobj.y += player.velocity.y * player.speed
			}
		}
		for(let drp in this.dropobjects){
			let drpobj = this.dropobjects[drp]
			drpobj.x -= player.velocity.x * player.speed
			drpobj.y += player.velocity.y * player.speed
		}
		}
	}
	destroy(){ // Full clear not usable object
		for(let obj in this.gameobjects){
			if(this.gameobjects[obj].isDestroyed){
				delete this.gameobjects[obj]
			}
		}
		for(let drp in this.dropobjects){
			if(this.dropobjects[drp].isDestroyed){
				delete this.dropobjects[drp]
			}
		}
	}
	update(){
		this.playerMovement()
		this.destroy()
	}
	subprocess(){
		return null
	}
}
