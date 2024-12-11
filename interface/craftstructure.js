class CraftOneStructure{
	constructor(width,height){
		// Position not needed to fill
		// It will be implemented into scroll
		//(scroll ignore position and use own)
		this.self = new WindowChain(0,0,width,height)
		this.self.addChild(180,20,180,100,
						   new ButtonLink(null,10,20,30,20,"next"),
						   [new Button(10,35,30,20,'open')])
		this.self.structure = new Structure(0,0,100,100)
	}
}
class CraftStructureManager{
	constructor(x,y){
		this.scroll = new ScrollVertical(x,y) 

		this.put = new PutStructure()
	}
	addCraft(){
		let w,h
		w = 150
		h = 70
		let crftitm = new CraftOneStructure(w,h)
		this.scroll.addItem(crftitm.self,w,h)
	}
	update(){
		this.scroll.update()
		for(let s in this.scroll.items){
			let scrl = this.scroll.items[s]
			if(scrl.chain[0].elements[0].isActive.by.click){
				this.put.structure = scrl.structure
				console.log(s)
			}
		}
		this.put.update()
	}
}
var craftStructureSystem = new CraftStructureManager(120,50)
for(let i=0; i<20; i++){
	craftStructureSystem.addCraft()
}

