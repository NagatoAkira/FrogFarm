class Scene{
	constructor(){
		this.gameobjects = [] // Absolutely all gameobjects
		this.render = [] // Gameobjects which must be rendered by scene

		this.dropobjects = [] // Collectable objects 

		this.structures = [] // All structures
	}
	draw(){
		for(let rnd in this.render){
			this.render[rnd].update()
		}
		for(let drp in this.dropobjects){
			this.dropobjects[drp].update()
		}
		for(let str in this.structures){
			if(this.structures[str])
			this.structures[str].update()
		}
	}
	destroy(){ // Full clear not usable object
		for(let obj in this.gameobjects){
			if(this.gameobjects[obj].isDestroyed){
				delete this.gameobjects[obj]
			}
		}
		for(let drp in this.dropobjects){
			if(this.dropobjects[drp].isDestroyed){
				delete this.dropobjects[drp]
			}
		}
		for(let str in this.structures){
			if(this.structures[str].self.isDestroyed){
				delete this.structures[str]
			}
		}
	}
	detectRenderable(){ // Detect all gameobjects which must be rendered
		this.render = []
		for(let obj in this.gameobjects){
			// Distance between player and screen borders for render
			let dist = (canvas.height>canvas.width ? canvas.height : canvas.width)+100
			let gmobj = this.gameobjects[obj]
			if(getDistance(gmobj.x, gmobj.y, canvas.width/2, canvas.height/2)<dist){
				this.render.push(this.gameobjects[obj])
			}
		}
	}
	update(){
		this.destroy()
		this.draw()
	}
	subprocess(){ // It works like update but with more time interval
		this.detectRenderable()
	}
}