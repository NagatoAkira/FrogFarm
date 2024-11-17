class Tongue{
	constructor(){
		this.self = new GameObject(player.self.x,player.self.y,50,50)
		this.speed = 8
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
	update(){
		this.move()
	}
}