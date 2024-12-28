class DeleteStructure{
	constructor(){
		// This variable storages chosen structure
		this.current = null

		// To update only structures in scene
		this.render = []

		this.button = new Button(0,0,150,50,"Destroy")

		// There is visibility used for activation delete operation
		this.isVisible = false
	}
	filter(){
		this.render = []
		for(let str in scene.structures){
			let self = scene.structures[str].self
			if(getDistance(player.self.x, player.self.y, self.x, self.y) < (canvas.width>canvas.height ? canvas.width : canvas.height)){
			if(scene.structures[str].self.isVisible){
				this.render.push(scene.structures[str])
			}
			}
		}
	}
	isOverlapped(structure, self){ // Check mouse overlap to structure
		if(structure == null || self == null){
			return 
		}
		if(mouse.x > self.x-self.width/2 && mouse.x < self.x+self.width/2){
		if(mouse.y > self.y-self.height/2 && mouse.y < self.y+self.height/2){
			return structure
		}
		}
		return
	}
	draw(){
		for(let rnd in this.render){
			if(this.render[rnd] == null){continue}

			let curr = this.isOverlapped(this.render[rnd],this.render[rnd].self)
			if(curr != null){
				ctx.fillStyle = "rgba(0,200,0,0.5)"
			}else{
				ctx.fillStyle = "rgba(0,255,0,0.5)"
			}
			if(this.current!=null){
			if(this.current.self.id == this.render[rnd].self.id){
				ctx.fillStyle = "rgba(255,0,0,0.5)"
			}
			}
			curr = this.render[rnd].self
			ctx.fillRect(curr.x-curr.width/2, curr.y-curr.height/2, curr.width, curr.height)
		}
	}
	delete(){
		for(let rnd in this.render){
			if(this.render[rnd] == null){continue}
				
			let curr = this.isOverlapped(this.render[rnd],this.render[rnd].self)

			if(mouse.isClicked && !this.button.isActive.by.press){
			if(curr!=null){
				this.current = curr
				break
			}else{
				this.current = null
			}
			}
		}
		if(this.current!=null){
			let curr = this.current.self
			let gap = 10
			this.button.x = curr.x
			this.button.y = curr.y - curr.height/2 - this.button.height/2 - gap
			
			this.button.update() 

			if(this.button.isActive.by.click){
				this.current.self.isVisible = false
				this.current.self.isDestroyed = true
				this.current = null
			}
		}
	}
	update(){
		if(this.isVisible){
			this.filter()
			this.delete()
			this.draw()
		}
	}
}