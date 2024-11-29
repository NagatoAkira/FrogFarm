class BreakableObject{
	constructor(x,y,w,h,hp,image){
		this.self = new GameObject(x,y,w,h,{self:{path:image,x:0,y:0}})
		this.self.tag = "environmentobject"

		this.self.hp = hp //Health Points

		this.animations = {}
		this.animations.damageTimer = new FrameTimer(20)
		this.animations.isGetDamage = false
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
					this.self.imageDeformation.height = 1-0.3/(max-curr)
					this.self.imageDeformation.width = 1+0.3/(max-curr) 
				}else{
					this.self.imageDeformation.height = 0.7+0.3/(max-curr)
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
	update(){
		this.animateGetDamage()
	}
}

class Tree{
	constructor(x,y){
		this.prime = new BreakableObject(x,y,30,80,20,"sprites/nature/tree.svg")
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

		this.prime.update()
		this.draw()
	}
}