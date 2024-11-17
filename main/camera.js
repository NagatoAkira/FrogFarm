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
	update(){
		for(let obj in this.gameobjects){
			return null
		}
	}
}
