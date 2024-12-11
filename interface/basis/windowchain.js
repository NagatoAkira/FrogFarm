class WindowChain{
	constructor(x,y,width,height){
		// It class created to make window transition to othwer windows by buttons
		// Every window can have button to other window and create window hierarchy(tree)
		this.x = x
		this.y = y

		this.width = width
		this.height = height
		// In root 'base' makes backgound of window and 'elements' makes other any functions
		// The 'button' gives information from what button it was opened (class Button())
		// So every added element must have own function 'update' 
		this.root = new Window(x,y,width,height)
		this.root.isVisible = true
		this.chain = [] // Add using exmaple of root
	}
	addChild(x,y,width,height,button,elements){
		let win = new Window(x,y,width,height,elements)
		button.window = win // Add into button this window and in window this button
		win.button = button // Button must be class of ButtonLink

		// Set parent
		if(this.chain[0]==null){
			win.parent = this.root
		}else{
			win.parent = this.chain[this.chain.length-1]
		}

		// Save temprorary position to correctly update
		button.x = button.button.x
		button.y = button.button.y
		win.parent.child = {x:win.x, y:win.y}
		win.save = {elements:[]}
		for(let e in elements){
			e = elements[e]
			win.save.elements.push({x:e.x, y:e.y})
		}
		
		// Finally add to chain
		this.chain.push(win)
	}
	syncButtonToWindow(window,button){
		let win = window
		button.button.x = win.parent.x + button.x
		button.button.y = win.parent.y + button.y
	}
	syncChildToParent(parent,child){
		child.x = parent.x+parent.child.x
		child.y = parent.y+parent.child.y
	}
	syncElements(window){
		let win = window
		for(let e in win.elements){
			let curr = win.elements[e]
			let save = win.save.elements[e]
			curr.x = save.x+win.x
			curr.y = save.y+win.y
		}
	}
	updateData(){ // It created to work well with Scroll system
		this.root.x = this.x
		this.root.y = this.y

		this.root.width = this.width
		this.root.height = this.height
	}
	update(){
		this.updateData()
		this.root.update()

		if(this.chain[0]!=null){
			this.syncChildToParent(this.root, this.chain[0])
		}

		for(let c in this.chain){
			let win = this.chain[c]
			win.update()
			// Synchronize elements in the window
			this.syncElements(win) 
			// Update child
			if(c!=0){
				this.syncChildToParent(this.chain[c-1], this.chain[c])
			}
			// Control child visibility
			if(!win.parent.isVisible){
				win.isVisible = false
			}
			// Update button to next child
			if(win.button!=null){
				this.syncButtonToWindow(win, win.button)
				if(win.parent.isVisible){
				win.button.update()
				}
			}
		}
	}
}
var windowchain = new WindowChain(200,200,200,150)
windowchain.addChild(500,500,200,200,new ButtonLink(null,0,30,100,50,"Test"),null)