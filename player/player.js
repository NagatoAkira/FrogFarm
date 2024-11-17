class Player{
	constructor(){
		this.self = new GameObject(canvas.width/2,canvas.height/2,100,100)

		this.speed = 5 
	}
	move(){
		this.self.x += map.dir.x * this.speed
		this.self.y -= map.dir.y * this.speed
	}
	update(){
		this.move()
	}
}