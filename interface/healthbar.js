class HealthBar{
	initHearts(){
		let gap = 5
		for(let i=0; i<this.max; i++){
			this.addHeart((i%5)*(gap+this.params.heart.width),Math.floor(i/5)*(this.params.heart.height))
		}
	}
	constructor(x,y,health){
		this.x = x
		this.y = y

		this.health = health
		this.max = health

		this.hearts = []
		
		this.isGotDamage = true // It is true to register first highlighted heart

		this.params = {heart:{width:35, height:35}}
		this.initHearts()
	}
	addHeart(x,y){
		this.hearts.push(new Heart(this.x+x, this.y+y, this.params.heart.width, this.params.heart.height))
	}
	registerHighlighted(){
		if(this.isGotDamage){
			let product = 1.2
			if(this.hearts[this.health]!=null){
				this.hearts[this.health].width/=product
				this.hearts[this.health].height/=product
				this.hearts[this.health].isFull = false
			}

			if(this.health > 0){
			this.isGotDamage = false
			this.health--
			}else{
			console.log("Dead") // Test
			}

			if(this.hearts[this.health]!=null){
			this.hearts[this.health].width *= product
			this.hearts[this.health].height *= product
			}
		}
	}
	draw(){
		for(let hrt in this.hearts){
			this.hearts[hrt].draw()
		}
		this.hearts[this.highlight]
	}
	update(){
		this.registerHighlighted()
		this.draw()
	}
}


class Heart{ // This class needed only for visualization
	constructor(x,y,width,height){
		this.x = x
		this.y = y

		this.width = width
		this.height = height

		this.images = {full:new Image(), empty:new Image()}
		this.images.full.src = "sprites/interface/heart.svg"
		this.images.empty.src = "sprites/interface/heart_empty.svg"

		this.isFull = true
	}

	draw(){
		if(this.isFull){
			ctx.drawImage(this.images.full, this.x-this.width/2, this.y-this.height/2, this.width, this.height)
		}else{
			ctx.drawImage(this.images.empty, this.x-this.width/2, this.y-this.height/2, this.width, this.height)
		}
	}
}