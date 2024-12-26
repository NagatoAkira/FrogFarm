class CraftOneStructure{
	constructor(structure,width,height,name){
		// Position not needed to fill
		// It will be implemented into scroll
		//(scroll ignore position and use own)
		this.self = new WindowChain(0,0,width,height)
		this.self.addChild(180,20,180,100,
						   new ButtonLink(null,0,0,width,height,name),
						   [new Button(0,35,30,20,'craft')])
		this.self.structure = new GhostStructure(structure)
	}
}
class CraftStructureManager{
	constructor(x,y){
		this.scroll = new ScrollVertical(x,y) 

		this.put = new PutStructure()
		this.delete = new ButtonLink(new DeleteStructure(),canvas.width-60, canvas.height/2, 100,50,'delete')

		// It needed to make possible be active only one window
		this.activeWindow = null 
	}
	addCraft(structure,name){
		let w,h
		w = 150
		h = 70
		let crftitm = new CraftOneStructure(structure,w,h,name)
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
					scrl.structure = new GhostStructure(scrl.structure.prime.copy())
					console.log(scene.structures)
				}
				if(btn != null && btn.text == 'craft'){
					btn.text = 'put'
				}
				break
			}
		}
		this.put.update()
		this.delete.update()
	}
}




