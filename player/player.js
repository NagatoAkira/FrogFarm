class Player{
	constructor(){
		this.self = new GameObject(canvas.width/2,canvas.height/2,35,35,
								  {body:{path:"sprites//animations//idle.png",x:0, y:40},
								   head:{path:"sprites//animations//head.png",x:0, y:0},
								   openmouth:{path:"sprites//animations//openedmouth.png",x:0,y:0}},
								  {run:{path:"sprites//animations//run.png",
								  frames:15,w:150,h:150,x:0,y:40},
								  openmouth:{path:"sprites//animations//openmouth.png",
								  frames:10,w:150,h:150,x:0,y:0}})
		this.self.tag = "player"
		this.self.circle.isVisible = false

		this.velocity = {x:0,y:0}

		this.speed = 7
	}
	move(){
		let vec = getVector(0,0,map.dir.x,map.dir.y)
		this.self.x += vec.x * this.speed*camera.scale
		this.self.y -= vec.y * this.speed*camera.scale

		this.velocity.x = vec.x
		this.velocity.y = vec.y
	}
	collide(){
		let gmobj,tmp
		tmp = Infinity
		for(let rnd in scene.render){
			rnd = scene.render[rnd]
			if(rnd.tag == "player"){continue}
			if(!rnd.isVisible){continue}
			let dist = getDistance(this.self.x, this.self.y, rnd.x, rnd.y)
			if(dist < tmp){
				tmp = dist
				gmobj = rnd
			}
		}
		if(gmobj!=null && gmobj.isVisible){
			if(gmobj.collision.type == 'round'){
				if(getDistance(gmobj.circle.x+gmobj.x, gmobj.circle.y+gmobj.y, this.self.x ,this.self.y) < gmobj.circle.radius){
					let vec = getVector(gmobj.x, gmobj.y, this.self.x, this.self.y)
					this.self.x = gmobj.x + vec.x*gmobj.circle.radius*camera.scale + 0.09
					this.self.y = gmobj.y + vec.y*gmobj.circle.radius*camera.scale + 0.09
				}
			}
			if(gmobj.collision.type == 'square'){
				if(gmobj.detectCollisionState(this.self)){
					let vec = getVector(gmobj.x, gmobj.y, this.self.x, this.self.y)
					this.self.x -= this.velocity.x*this.speed*camera.scale
					this.self.y += this.velocity.y*this.speed*camera.scale
				}
			}
		}
	}
	animate(){
		let w,h
		w = 80
		h = 80

		// Make Screen Flip
		if(mouse.isPressed){
			if(player.self.x - mouse.x > 0){
				this.self.flip = true
			}else{
				this.self.flip = false
			}
		}else{
		if(this.velocity.x < 0){
			this.self.flip = true
		}
		if(this.velocity.x > 0){
			this.self.flip = false
		}
		}
		// Frog Body
		if(this.velocity.x != 0 || this.velocity.y != 0){
			if(mouse.isPressed && Math.abs(this.velocity.x+mouse.x) > Math.abs(mouse.x)){
				this.self.animate("run",w,h)
			}else{
				this.self.animate("run",w,h,true)
			}
		}else{
			this.self.draw("body",w,h)
		}
		// Tongue Start
		ctx.beginPath()
		if(this.self.flip){
			ctx.arc(player.self.x+8*camera.scale, player.self.y, 12*camera.scale, 0, 2 * Math.PI, false)
		}else{
			ctx.arc(player.self.x-8*camera.scale, player.self.y, 12*camera.scale, 0, 2 * Math.PI, false)
		}
		ctx.fillStyle = '#EC6C6C'
		ctx.fill()
		// Frog Head
		if(mouse.isPressed){
			if(this.self.animations["openmouth"].curr == this.self.animations["openmouth"].max-1){
			   this.self.animations["openmouth"].curr = Infinity
			}
			if(this.self.animations["openmouth"].curr > this.self.animations["openmouth"].max-1){
			   this.self.draw("openmouth",w,h)
			}else{
			   this.self.animate("openmouth",w,h)
			}
		}else if(getDistance(this.self.x, this.self.y, tongue.self.x, tongue.self.y)>this.speed*1.5){
			this.self.draw("openmouth",w,h)
			this.self.animations["openmouth"].curr = this.self.animations["openmouth"].max-1 // Return previus parameters
		}
		else{
			if(this.self.animations["openmouth"].curr > 0){
				this.self.animate("openmouth",w,h,true)
			}else{
				this.self.draw("head",w,h)
			}
		}
	}
	update(){
		this.animate()
	}
}