class ScrollItem{
	constructor(width,height){
		this.width = width
		this.height = height
	}
	drawGizmos(x,y){
		ctx.strokeStyle = "blue"
		ctx.strokeRect(x-this.width/2,y-this.height/2,this.width,this.height)
	}
}
class ScrollVertical{
	constructor(x,y){
		this.startPos = {x:x, y:y} // start position where scroll starts  
		this.endPos = {x:x, y:window.innerHeight-y} // end position where scroll stops		

		// Size will be defined if you will add item
		this.width = 0
		this.height = 0

		this.x = x
		this.y = y

		this.speed = 20 // scroll speed (by mouse)

		this.gap = 15 // gap between items
		this.y -= this.gap // we will return this distance after adding items

		this.items = [] // items of scroll

		this.prev = {} // object where we save previus data of metrics
		this.prev.mouse = {x:mouse.x, y:mouse.y} // previous position of mouse

		this.drag = {} // use if we move by drag
		this.drag.aclr = new FrameTimer() // drag acceleration
		this.drag.dir = 0 // drag direction

		this.slider = {height: this.endPos.y-this.startPos.y, width: 10, // full slider width
					   X: 0, Y: this.startPos.y, // full slider size
					   h: 10, w: 15, // moving part slider size
					   x: 0, y: 0, // position of moving part
					   isTouched: false} // check using slider 

		this.isRegister = true // For turn off activity of scroll method
	}
	addItem(width,height){
		this.items.push(new ScrollItem(width,height))
		
		this.width = width > this.width ? width : this.width
		this.height += this.gap + height	
	}
	move(){
		// Move by mouse scroll
		if(mouse.scroll != null){
			this.y += mouse.scroll * this.speed
		}
		// Move by mouse drag
		if(mouse.isPressed){ // If mouse pressed
			let dir
			
			dir = mouse.y-this.prev.mouse.y
			this.y += dir/2
			
			this.drag.aclr.max = Math.abs(dir)/2
			this.drag.dir = dir
			this.drag.aclr.recharge()
		}else{ // If mouse is free
			if(this.drag.aclr.max != null){
			this.drag.aclr.activate()
				this.y += this.drag.dir*parseInt(this.drag.aclr.max-this.drag.aclr.frames)/100
			}
		}
		// Stop Drag Acceleration
		if(this.drag.aclr.max != null){
		if(this.drag.aclr.frames == this.drag.aclr.max){
			this.drag.dir = 0
			this.drag.aclr.recharge()
			this.drag.aclr.max = null
		}
		}
	}
	blockmove(){
		if(this.items[0]==null){return}
		let fstitem = this.items[0] // First object in scroll objects 
		let lstitem = this.items[this.items.length-1] // Last object in scroll objects 
		if(this.startPos.y > this.y+this.height-this.slider.height){
			this.y = this.startPos.y-this.height+this.slider.height
		}
			
		if(this.endPos.y < this.y+this.gap+this.slider.height){
			this.y = this.endPos.y-this.gap-this.slider.height
		}
	}
	moveSlider(){
		// Detect parameters of slider
		if(this.items[0]==null){return}
		let height = this.slider.height // height of full slider
		
		let sldh = 1/this.items.length*height // height of moving part slider
		sldh = sldh>10 ? sldh:10 // If slider moving part will be less than 10 change it
		this.slider.h = sldh

		let start = (this.startPos.y-this.height+this.slider.height)-this.startPos.y+this.gap
		let end = this.endPos.y-this.gap-this.slider.height-this.startPos.y+this.gap
		let max = end - start

		start -= sldh*(max/height)
		max = end - start

		let add = Math.abs(end/max)*height+this.startPos.y
		//this.slider.y = -(this.y-this.startPos.y+this.gap)/max*height+add
		// Move by slider
		if(this.slider.isTouched){
			let dir = (mouse.y - this.slider.y-this.slider.h/2)>0 ? 1 : -1
			dir *= 10

			if(Math.abs(mouse.y - this.slider.y-this.slider.h/2) > Math.abs(dir)+1){
				this.slider.y += dir
				this.y -= dir/height*max
			}
		}else{
			this.slider.y = -(this.y-this.startPos.y+this.gap)/max*height+add
		}
	}
	blockSliderMove(){
		// Block movement
		if(this.startPos.y > this.slider.y){
			this.slider.y = this.startPos.y
		}
		if(this.endPos.y < this.slider.y + this.slider.h){
			this.slider.y = this.endPos.y - this.slider.h
		}
	}
	detectUsingSlider(){
		if(mouse.isPressed){

		let w = {w1:this.slider.X, w2:this.slider.X+this.slider.w}
		let h = {h1:this.slider.Y, h2:this.slider.Y+this.slider.height}

		if(!this.slider.isTouched){
			if(mouse.x > w.w1 && mouse.x < w.w2){
			if(mouse.y > h.h1 && mouse.y < h.h2){
				this.slider.isTouched = true
			}
			}
		}
		}else{
			this.slider.isTouched = false
		}
	}
	drawSlider(){
		ctx.fillStyle = 'rgba(0,0,0,0.5)'
		ctx.fillRect(this.slider.X,this.slider.Y,this.slider.width,this.slider.height)
		ctx.fillStyle = 'rgba(255,0,0,0.5)'
		ctx.fillRect(this.slider.x, this.slider.y,this.slider.w,this.slider.h)
	}
	draw(){
		let height = 0
		for(let i in this.items){
			let item = this.items[i]
			height += item.height+this.gap
			this.items[i].drawGizmos(this.x,this.y+height-item.height/2)
		}
		this.drawSlider()
	}
	update(){
		if(!this.isRegister){return}
			
		if(!this.slider.isTouched){
		this.move() // Give possibility to make scroll
		} 
		this.moveSlider() // Move Slider

		this.blockSliderMove() // To define where slider movement stop
		this.blockmove() // To define where scroll movement stop

		this.draw()

		this.detectUsingSlider() // If Slider is touches slider.isTouched will be activated

		this.prev.mouse.x = mouse.x
		this.prev.mouse.y = mouse.y
	}
}
var scroll = new ScrollVertical(150,150) // Test

for(let i=0; i<20; i++){
scroll.addItem(150,50)
}

//console.log(scroll.width, scroll.height)