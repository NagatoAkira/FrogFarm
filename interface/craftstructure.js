class CraftOneStructure{
	constructor(width,height){
		// Position not needed to fill
		// It will be implemented into scroll
		//(scroll ignore position and use own)
		this.x = 0
		this.y = 0

		this.width = width
		this.height = height

		this.chain = [{x:0,y:0,w:50,h:50,button:},]
	}
	drawGizmos(){
		ctx.strokeRect(this.x, this.y, this.width, this.height)
	}
	update(){
		this.drawGizmos()
	}
}
class CraftStructureManager{
	constructor(x,y){
		this.scroll = new ScrollVertical(x,y) 
	}
	addCraft(){
		let w,h
		w = 150
		h = 70
		this.scroll.addItem(new CraftOneStructure(w,h),w,h)
	}
	update(){
		this.scroll.update()
	}
}
var craftStructureSystem = new CraftStructureManager(50,50)
for(let i=0; i<20; i++){
	craftStructureSystem.addCraft()
}

