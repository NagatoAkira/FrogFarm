class Tree{
	constructor(x,y){
		this.prime = new BreakableObject(x,y,50,90,50,"sprites/nature/tree.svg")
		this.self = this.prime.self
		this.self.circle.radius *= 1.5

		this.drop = [new DropObject('wood',x,y+Math.random()*20,30,30,Math.random()>0.5 ? 35: -35,"sprites/items/wood.svg"),
					 new DropObject('wood',x,y+Math.random()*20,30,30,Math.random()>0.5 ? 35: -35,"sprites/items/wood.svg")]
		this.prime.drop = this.drop

	}
	draw(){
		if(!this.self.isVisible){return}
		this.self.draw("self",150,150)
	}
	update(){
		this.prime.update()
		this.draw()
		this.prime.drawHealth()
	}
}

class BerryBush{
	tagDrop(){
		for(let drp in this.drop){
			this.drop[drp].isUseable = true
			this.drop[drp].tag = 'food'
			this.drop[drp].energy = 20
		}
	}
	constructor(x,y){
		this.prime = new BreakableObject(x,y,50,50,20,"sprites/nature/berry_bush.svg")
		this.self = this.prime.self
		this.self.circle.radius *= 1

		this.drop = [new DropObject('berrybush',x,y+Math.random()*20,30,30,Math.random()>0.5 ? 22: -22,"sprites/nature/berry_bush.svg"),
					 new DropObject('berrybush',x,y+Math.random()*20,30,30,Math.random()>0.5 ? 22: -22,"sprites/nature/berry_bush.svg")]
		this.tagDrop()

		this.prime.drop = this.drop
	}
	draw(){
		if(!this.self.isVisible){return}
		this.self.draw("self",100,100)
	}
	update(){
		this.prime.update()
		this.draw()
		this.prime.drawHealth()
	}
}