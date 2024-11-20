class Player{
	constructor(){
		this.self = new GameObject(canvas.width/2,canvas.height/2,40,40,
								  {body:{path:"sprites//animations//idle.png",x:0, y:40},
								   head:{path:"sprites//animations//head.png",x:0, y:0}},
								  {run:{path:"sprites//animations//run.png",
								  frames:15,w:150,h:150,x:0,y:40},
								  openmouth:{path:"sprites//animations//openmouth.png",
								  frames:10,w:150,h:150,x:0,y:0}})
		this.self.tag = "player"

		this.velocity = {x:0,y:0}

		this.speed = 6

		 
	}
	move(){
		let vec = getVector(0,0,map.dir.x,map.dir.y)
		this.self.x += vec.x * this.speed
		this.self.y -= vec.y * this.speed

		this.velocity.x = vec.x
		this.velocity.y = vec.y
	}
	animate(){
		let w,h
		w = 80
		h = 80
		// Make Screen Flip
		if(this.velocity.x < 0){
			this.self.flip = true
		}
		// Frog Body
		if(this.velocity.x > 0){
			this.self.flip = false
		}
		if(this.velocity.x != 0 || this.velocity.y != 0){
			this.self.animate("run",w,h)
		}else{
			this.self.draw("body",w,h)
		}
		// Frog Head
		this.self.draw("head",w,h)
	}
	update(){
		this.animate()
	}
}