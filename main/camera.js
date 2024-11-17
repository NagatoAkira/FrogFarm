class Camera{
	constructor(){
		this.x = canvas.width/2
		this.y = canvas.height/2

		this.gameobjects = []
	}
	move(gameobject,_x,_y){
		gameobject.x += _x
		gameobject.y += _y
	}
	areaMovement(){ // Area where can be player
		let dist = getDistance(canvas.width/2, canvas.height/2, player.self.x, player.self.y) // Distance between player and area borders
		// Additional limits of borders for visibility of player 
		let limit = (player.self.height>player.self.width ? player.self.height : player.self.width)*1.5
		let radius = (canvas.height>canvas.width ? canvas.width/2 : canvas.height/2) - limit // Radius where can be player
		if(dist > radius){
			let vec = getVector(canvas.width/2, canvas.height/2, player.self.x, player.self.y)
			player.self.x = canvas.width/2 + vec.x*(radius-0.09)
			player.self.y = canvas.height/2 + vec.y*(radius-0.09)
		}
	}
	update(){
		this.areaMovement()
	}
}
