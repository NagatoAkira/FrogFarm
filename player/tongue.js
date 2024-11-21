class Tongue{
	constructor(){
		this.self = new GameObject(player.self.x,player.self.y,20,20)
		this.self.tag = "player"

		this.speed = 10

		this.currentGameObject = null // Gameobject which nearby tongue
	}
	blockmove(){
		let dist = getDistance(player.self.x, player.self.y, this.self.x, this.self.y)
		let radius = 250
		if(dist > radius){
			let vec = getVector(player.self.x, player.self.y, this.self.x, this.self.y)
			this.self.x = player.self.x + vec.x * (radius-0.09)
			this.self.y = player.self.y + vec.y * (radius-0.09)
		}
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
	animate(){
		if(player.self.animations["openmouth"].curr == 0){return null}
		// Draw Middle of Tongue
		ctx.beginPath()
		ctx.moveTo(player.self.x, player.self.y)
		ctx.lineTo(this.self.x, this.self.y)
		ctx.lineWidth = 8
		ctx.strokeStyle = '#EC6C6C'
		ctx.stroke()
		ctx.lineWidth = 1
		// Draw End of Tongue
		ctx.beginPath()
		ctx.arc(this.self.x, this.self.y, 10, 0, 2 * Math.PI, false)
		ctx.fillStyle = '#EC6C6C'
		ctx.fill()
	}
	update(){
		this.blockmove()
		this.move()
		this.animate()
		this.detectGameObject()
	}
}