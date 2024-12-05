class BreakableObject{
	constructor(x,y,w,h,hp,image){
		this.self = new GameObject(x,y,w,h,{self:{path:image,x:0,y:0}})
		this.self.tag = "environmentobject"

		this.self.hp = hp //Current Health Points
		this.self.maxhp = hp //Maximum Health Points

		this.animations = {}
		this.animations.damageTimer = new FrameTimer(20)
		this.animations.isGetDamage = false
	}
	destroyitself(){
		if(this.self.isVisible && this.self.hp == 0){
			this.self.isVisible = false
			for(let drp in this.drop){
				this.drop[drp].isVisible = true
			}	
		}
	}
	animateGetDamage(){
		if(tongue.currentGameObject != null){

		if(tongue.currentGameObject.id == this.self.id){
			this.animations.isGetDamage = true
		}
		}	
		let curr,max
		curr = this.animations.damageTimer.frames
		max = this.animations.damageTimer.max

		if(this.animations.isGetDamage){
			if(max-curr != 0){
				if(max/2 > curr){
					this.self.imageDeformation.height = 1-0.1/(max-curr)
					this.self.imageDeformation.width = 1+0.3/(max-curr) 
				}else{
					this.self.imageDeformation.height = 0.9+0.1/(max-curr)
					this.self.imageDeformation.width = 1.3-0.3/(max-curr)
				}
			}

			this.animations.damageTimer.activate()
		}
		
		if(curr > max-1){
			this.animations.isGetDamage = false
			this.animations.damageTimer.recharge()
			this.self.imageDeformation.height = 1
			this.self.imageDeformation.width = 1
		}
	}
	drawHealth(){
		let height = 10 // Height of this object healthbar
		let gap = 10 // Additional distance to draw healthbar
		if(tongue.currentGameObject != null && tongue.currentGameObject.id == this.self.id){
		if(this.self.hp > 0){
		ctx.fillStyle = "rgba(0,0,0,0.5)"
		ctx.fillRect(this.self.x-this.self.width/2, this.self.y+this.self.height/2+gap, this.self.width, height)
		ctx.fillStyle = "#EC6C6C"
		ctx.fillRect(this.self.x-this.self.width/2, this.self.y+this.self.height/2+gap, this.self.width*(this.self.hp/this.self.maxhp), height)
		}
		}
	}
	update(){
		this.destroyitself()
		this.animateGetDamage()
	}
}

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