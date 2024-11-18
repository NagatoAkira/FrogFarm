class Tongue{
	constructor(){
		this.self = new GameObject(player.self.x,player.self.y,50,50)
		this.self.tag = "player"

		this.speed = 8

		this.currentGameObject = null // Gameobject which nearby tongue
	}
	move(){
		let vec = null
		if(mouse.isPressed){
			vec = getVector(this.self.x, this.self.y, mouse.x, mouse.y)
			if(getDistance(this.self.x, this.self.y, mouse.x, mouse.y) > this.speed){
				this.self.x += vec.x * this.speed
				this.self.y += vec.y * this.speed
			}else{
				this.self.x = mouse.x
				this.self.y = mouse.y
			}
		}else if(getDistance(this.self.x, this.self.y, player.self.x, player.self.y) > player.speed*1.1){
			vec = getVector(this.self.x, this.self.y, player.self.x, player.self.y)
			this.self.x += vec.x * this.speed
			this.self.y += vec.y * this.speed
		}else{
			this.self.x = player.self.x
			this.self.y = player.self.y
		}
	}
	detectGameObject(){ // If player pressed mouse, tongue detects what gameobject nearby
		if(mouse.isPressed){
		for(let rnd in scene.render){
			rnd = scene.render[rnd]
			if(getDistance(rnd.x, rnd.y, this.self.x, this.self.y) < this.speed){
				this.currentGameObject = rnd
				return null
			}
		}
		}
	}
	update(){
		this.move()
		this.detectGameObject()
	}
}