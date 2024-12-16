class CraftOneStructure{
	constructor(width,height,name){
		// Position not needed to fill
		// It will be implemented into scroll
		//(scroll ignore position and use own)
		this.self = new WindowChain(0,0,width,height)
		this.self.addChild(180,20,180,100,
						   new ButtonLink(null,0,0,width,height,name),
						   [new Button(0,35,30,20,'craft')])
		this.self.structure = new Structure(0,0,100,100)
	}
}
class CraftStructureManager{
	constructor(x,y){
		this.scroll = new ScrollVertical(x,y) 

		this.put = new PutStructure()

		// It needed to make possible be active only one window
		this.activeWindow = null 
	}
	addCraft(name){
		let w,h
		w = 150
		h = 70
		let crftitm = new CraftOneStructure(w,h,name)
		this.scroll.addItem(crftitm.self,w,h)
	}
	update(){
		this.scroll.update()
		for(let s in this.scroll.items){
			let scrl = this.scroll.items[s]
			if(scrl.chain[0].button.button.isActive.by.click){
				if(this.activeWindow!=null && this.activeWindow.id!=scrl.chain[0].id){
					this.activeWindow.isVisible = false
				}
				this.activeWindow = scrl.chain[0]
			}
			if(scrl.chain[0].elements[0].isActive.by.click){
				let btn = scrl.chain[0].elements[0]
				if(btn.text == 'put'){
					btn.text = 'craft'
					btn = null
					this.put.structure = scrl.structure // Add to put structure
					// Refill with new Structure object
					scrl.structure = new Structure(scrl.structure.self.x, scrl.structure.self.y,
											   scrl.structure.self.width, scrl.structure.self.height)
				}
				if(btn != null && btn.text == 'craft'){
					btn.text = 'put'
				}
				break
			}
		}
		this.put.update()
	}
}
var craftStructureSystem = new CraftStructureManager(120,50)

craftStructureSystem.addCraft("Bonfire")



