class NatureObject{
	constructor(x,y,w,h,hp,image){
		this.self = new GameObject(x,y,w,h,{self:{path:image,x:0,y:0}})
		this.self.tag = "environmentobject"

		this.self.hp = hp //Health Points
	}
}

class Tree{
	constructor(x,y){
		this.self = new NatureObject(x,y,30,80,20,"sprites/nature/tree.svg")
		this.prime = this.self.self
		this.drop = new DropObject('wood',x,y+20,30,30,Math.random()>0.5 ? 4: -4,"sprites/nature/tree.svg")
	}
	destroyitself(){
		if(this.prime.isVisible && this.prime.hp == 0){
			this.prime.isVisible = false
			this.drop.isVisible = true	
		}
	}
	draw(){
		if(!this.prime.isVisible){return}
		this.prime.draw("self")
	}
	update(){
		this.destroyitself()
		this.draw()
	}
}