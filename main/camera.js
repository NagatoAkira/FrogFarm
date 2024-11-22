class Camera{
	constructor(){
		this.x = canvas.width/2
		this.y = canvas.height/2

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
	areaMovement(){ // Area where move player relative camera
		let dist = getDistance(canvas.width/2, canvas.height/2, player.self.x, player.self.y) // Distance between player and area borders
		// Additional limits of borders for visibility of player 
		let limit = (player.self.height>player.self.width ? player.self.height : player.self.width)*1.5
		let radius = 300 // Radius where can be player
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
	update(){
		this.playerMovement()
	}
	subprocess(){
		return null
	}
}
