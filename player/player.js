class Player{
	constructor(){
		this.self = new GameObject(canvas.width/2,canvas.height/2,100,100)

		this.speed = 6 
	}
	move(){
		let vec = getVector(0,0,map.dir.x,map.dir.y)
		this.self.x += vec.x * this.speed
		this.self.y -= vec.y * this.speed
	}
	update(){
		this.move()
	}
}