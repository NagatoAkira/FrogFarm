class Tongue{
	constructor(){
		this.self = new GameObject(player.self.x,player.self.y,20,20)
		this.self.tag = "player"
		this.self.name = "tongue"
		this.self.circle.isVisible = false

		this.damage = 5
		this.speed = 10

		this.currentGameObject = null // Gameobject which nearby tongue
		this.isRegister = true // Make Register Inner Game Actions

		this.catchedDropObject = null // Drop Object which was catched by tongue
	}
	blockmove(){
		let dist = getDistance(player.self.x, player.self.y, this.self.x, this.self.y)
		let radius = 250 * camera.scale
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
				this.self.x += vec.x * this.speed * camera.scale
				this.self.y += vec.y * this.speed * camera.scale
			}else{
				this.self.x = mouse.x
				this.self.y = mouse.y
			}
		}else if(getDistance(this.self.x, this.self.y, player.self.x, player.self.y) > player.speed*1.1){
			vec = getVector(this.self.x, this.self.y, player.self.x, player.self.y)
			this.self.x += vec.x * this.speed * camera.scale
			this.self.y += vec.y * this.speed * camera.scale
		}else{
			this.self.x = player.self.x 
			this.self.y = player.self.y 
		}
	}
	detectGameObject(){ // If player pressed mouse, tongue detects what gameobject nearby
		if(!this.isRegister){return}
		let obj = this.currentGameObject
		if(mouse.isPressed){
			// If Detected GameObject too far from tongue clear it
			if(obj != null){
			if(!this.self.detectCollisionState(obj)){
				obj.color = 'green'
				this.currentGameObject = null
			}	
			}
		// Main Part to detect GameObject
		for(let rnd in scene.render){
			rnd = scene.render[rnd]
			if(rnd.id == player.self.id){continue}
			if(rnd.id != this.self.id){
			if(this.self.detectCollisionState(rnd)){
				this.currentGameObject = rnd
				break
			}
			}
		}
		}else{
			if(obj != null){
				obj.color = 'green'
				this.currentGameObject = null
			}
		}
	}
	giveDamage(){
		if(!this.isRegister){return}
		let obj = this.currentGameObject
		if(obj != null){
			obj.color = 'red'
		if(obj.hp != null && obj.hp > 0){
			if(obj.tag == "environmentobject"){
				obj.hp -= this.damage
				if(obj.hp < 0){
					obj.hp = 0
				}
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
		ctx.lineWidth = 8*camera.scale
		ctx.strokeStyle = '#EC6C6C'
		ctx.stroke()
		ctx.lineWidth = 1
		// Draw End of Tongue
		ctx.beginPath()
		ctx.arc(this.self.x, this.self.y, 10*camera.scale, 0, 2 * Math.PI, false)
		ctx.fillStyle = '#EC6C6C'
		ctx.fill()
	}
	update(){
		this.blockmove()
		this.move()
		this.animate()
		this.detectGameObject()
	}
	subprocess(){
		this.giveDamage()
	}
}