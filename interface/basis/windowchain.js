class WindowChain{
	constructor(x,y,width,height){
		// It class created to make window transition to othwer windows by buttons
		// Every window can have button to other window and create window hierarchy(tree)
		this.isVisible = false
		this.isLock = false

		// In root 'base' makes backgound of window and 'elements' makes other any functions
		// The 'button' gives information from what button it was opened (class Button())
		// So every added element must have own function 'update' 
		this.root = new Window(x,y,width,height)
		this.chain = [] // Add using exmaple of root
	}
	addElem(elements,button,x,y,width,height){
		let win = new Window(x,y,width,height,elements)
		win.button = button // button must be class of ButonLink
		this.chain.push(win)
	}
	update(){
		this.root.update()
		for(let c in this.chain){
			let win = this.chain[c]
			win.update()
		}
	}
}

