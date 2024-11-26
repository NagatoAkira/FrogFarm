class NatureObject{
	constructor(x,y,w,h,hp,image){
		this.self = new GameObject(x,y,w,h,{self:{path:image,x:0,y:0}})
		this.self.tag = "environmentobject"

		this.self.hp = hp //Health Points
	}
}

class Tree{
	constructor(x,y){
		this.prime = new NatureObject(x,y,30,80,20,"sprites/nature/tree.svg")
		this.self = this.prime.self
		this.self.circle.radius *= 1.5

		this.drop = [new DropObject('wood',x,y+Math.random()*20,30,30,Math.random()>0.5 ? 4: -4,"sprites/nature/tree.svg"),
					 new DropObject('wood',x,y+Math.random()*20,30,30,Math.random()>0.5 ? 4: -4,"sprites/nature/tree.svg")]
	}
	destroyitself(){
		if(this.self.isVisible && this.self.hp == 0){
			this.self.isVisible = false
			for(let drp in this.drop){
				this.drop[drp].isVisible = true
			}	
		}
	}
	draw(){
		if(!this.self.isVisible){return}
		this.self.draw("self")
	}
	update(){
		this.destroyitself()
		this.draw()
	}
}