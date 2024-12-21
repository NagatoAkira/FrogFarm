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