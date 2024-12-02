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
		this.startPos = {x:x, y:y} // start position of scroll to stop define borders  

		this.x = x
		this.y = y

		// Size will be defined if you will add item
		this.width = 0
		this.height = 0

		this.speed = 10 // scroll speed

		this.gap = 15 // gap between items

		this.items = []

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
		if(mouse.scroll != null){
			if(this.type == "Vertical"){
				this.y += mouse.scroll * this.speed
			}
			if(this.type == "Horizontal"){
				this.x += mouse.scroll * this.speed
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
		this.move()
		this.draw()
	}
}
var scroll = new Scroll(150,150) // Test
scroll.addItem(150,50)
scroll.addItem(150,50)
console.log(scroll.width, scroll.height)