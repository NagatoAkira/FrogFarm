class ScrollItem{
	constructor(width,height){
		this.width = width
		this.height = height
	}
	drawGizmos(x,y){
		ctx.strokeStyle = "blue"
		ctx.strokeRect(x-this.width/2,y-this.height/2,this.width, this.height)
	}
}
class Scroll{
	constructor(x,y,type="Vertical"){
		this.startPos = {x:x, y:y} // start position where scroll starts  
		this.endPos = {x:window.innerWidth-x, y:window.innerHeight-y} // end position where scroll stops

		this.x = x
		this.y = y

		// Size will be defined if you will add item
		this.width = 0
		this.height = 0

		this.speed = 10 // scroll speed

		this.gap = 15 // gap between items

		this.items = [] // items of scroll

		this.prev = {} // object where we save previus data of metrics
		this.prev.mouse = {x:mouse.x, y:mouse.y} // previous position of mouse

		this.drag = {} // use if we move by drag
		this.drag.aclr = new FrameTimer() // drag acceleration
		this.drag.dir = 0 // drag direction

		this.type = type // type of scroll
	}
	addItem(width,height){
		this.items.push(new ScrollItem(width,height))
		if(this.type == "Vertical"){
			this.width = width > this.width ? width : this.width
			this.height += this.gap + height	
		}
		if(this.type == "Horizontal"){
			this.width += this.gap + width
			this.height = height > this.height ? height : this.height
		}
	}
	move(){
		// Move by mouse scroll
		if(mouse.scroll != null){
			if(this.type == "Vertical"){
				this.y += mouse.scroll * this.speed
			}
			if(this.type == "Horizontal"){
				this.x += mouse.scroll * this.speed
			}	
		}
		// Move by mouse drag
		if(mouse.isPressed){ // If mouse pressed
			if(this.type == "Vertical"){
				let dir
				dir = this.prev.mouse.y-mouse.y
				this.y += dir/2
				this.drag.aclr.max = Math.abs(dir)/2
				this.drag.dir = dir
				this.drag.aclr.recharge()
			}
		}else{ // If mouse is free
			if(this.type == "Vertical"){
				if(this.drag.aclr.max != null){
					this.drag.aclr.activate()
					this.y += this.drag.dir*parseInt(this.drag.aclr.max-this.drag.aclr.frames)/100
				}
			}
		}
		// Stop Drga Acceleration
		if(this.drag.aclr.max != null){
		if(this.drag.aclr.frames == this.drag.aclr.max){
			//console.log(this.drag.aclr.frames, this.drag.aclr.max)
			this.drag.dir = 0
			this.drag.aclr.recharge()
			this.drag.aclr.max = null
		}
		}
	}
	blockmove(){
		if(this.type == "Vertical"){
		if(this.startPos.y > this.y){
			this.y = this.startPos.y
		}
		if(this.endPos.y < this.y+this.height/2){
			this.y = this.endPos.y-this.height/2
		}
		}

		if(this.type == "Horizontal"){
		if(this.startPos.x > this.x){
			this.x = this.startPos.x
		}
		if(this.endPos.x < this.x+this.width/2){
			this.x = this.endPos.x-this.width/2
		}
		}	
	}
	draw(){
		if(this.type == "Vertical"){
			for(let i in this.items){
				let item = this.items[i]
				this.items[i].drawGizmos(this.x,this.y+i*(item.height+this.gap))
			}
		}
		if(this.type == "Horizontal"){
			for(let i in this.items){
				let item = this.items[i]
				this.items[i].drawGizmos(this.x+i*(item.width+this.gap),this.y)
			}
		}
	}
	update(){
		this.move() // Give possibility to make scroll
		this.blockmove() // To define where scroll movement stop
		this.draw()

		this.prev.mouse.x = mouse.x
		this.prev.mouse.y = mouse.y
	}
}
var scroll = new Scroll(150,150) // Test
scroll.addItem(150,50)
scroll.addItem(150,50)
console.log(scroll.width, scroll.height)