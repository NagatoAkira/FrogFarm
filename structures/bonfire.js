class Structure{
	constructor(x,y,width,height,images,animations){
		this.self = new GameObject(x,y,width,height,images,animations)

		this.dropinteract = new DropInteract()
	}
	detectTongueInteract(){
		let w,h
		w = this.self.width
		h = this.self.height
		return (getDistance(this.self.x, this.self.y, tongue.self.x, tongue.self.y) < (w>h?h:w))
	}
	pin(structure){ // Add structure to scene object
		scene.structures.push(structure)
	}
}

class Bonfire{
	constructor(x,y){
		this.prime = new Structure(x,y,70,70)
		this.self = this.prime.self

		this.prime.dropinteract.time = 60*3
		this.prime.dropinteract.max = this.prime.dropinteract.time
		this.prime.dropinteract.inProcess = false

		// Attention: You need add this stroke in the end of every structure object
		// It is necessary to update every structure functional 
		this.prime.pin(this) 
	}
	dropCookedDish(){
		// It won't work if you didn't chose the cell
		if(activecell.self==null || activecell.self.content==null){return}

		//let drop = this.prime.dropinteract.content[0]
		let inProcess = this.prime.dropinteract.inProcess

		// Run Process
		if(inProcess){
		if(this.prime.detectTongueInteract()){
			if(this.prime.dropinteract.content[0]!=null){

				let drop = this.prime.dropinteract.content[0]
				drop.reload(this.self.x, this.self.y)
				this.prime.dropinteract.drop()
				this.prime.dropinteract.drawProgressCircle()
				//drop.isVisible = true

				if(drop.isVisible){
				this.prime.dropinteract.content[0].speed = player.self.x>this.self.x ? -22:22

				this.prime.dropinteract.content[0] = null
				if(activecell.self!=null && activecell.self.content!=null){
					activecell.self.substruct(1)
					activecell.self = null
				}
				this.prime.dropinteract.inProcess = false 
				}
			}
		}else{
			// Reload Data if accidently stopped process
			this.prime.dropinteract.time = this.prime.dropinteract.max
		}
		}
		// Condition to drop cooked item
		if(!inProcess){
		if(this.prime.dropinteract.content[0]==null){
			// Attention: It is test variant(Later you should make full craft system)
			let test = DropObjectLib.read(activecell.self.content.name,this.self.x,this.self.y,null)
			this.prime.dropinteract.content[0] = test
			this.prime.dropinteract.time = this.prime.dropinteract.max	
			this.prime.dropinteract.inProcess = true
		}else{
			// Reload Data if accidently stopped process
			this.prime.dropinteract.content[0] = null
		}
		}
	}
	update(){
		this.dropCookedDish()
	}
	copy(x,y){
		return (new this.constructor(x,y))
	}
}