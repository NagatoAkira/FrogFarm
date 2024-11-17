class Scene{
	constructor(){
		this.gameobjects = []
	}
	draw(){
		for(let obj in this.gameobjects){
			this.gameobjects[obj].drawGizmos()
		}
	}
	update(){
		this.draw()
	}
}