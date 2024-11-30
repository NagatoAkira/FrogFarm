class HealthBar{
	initHearts(){
		let gap = 5
		for(let i=0; i<this.health; i++){
			this.addHeart((i%5)*(gap+this.params.heart.width),Math.floor(i/5)*(this.params.heart.height))
		}
	}
	constructor(x,y,health){
		this.x = x
		this.y = y

		this.health = health
		
		this.hearts = []
		this.max = 0 // Add numbers later

		this.params = {heart:{width:35, height:35}}
		this.initHearts()
		this.getDamage()
	}
	addHeart(x,y){
		this.hearts.push(new Heart(this.x+x, this.y+y, this.params.heart.width, this.params.heart.height))
		this.max++
	}
	deleteHeart(){
		delete this.hearts[this.hearts.length-1]
		this.hearts = this.hearts.filter(heart=>heart)
		this.max--
	}
	getDamage(){
		let product = 1.2
		if(this.health > -1){
		if(this.hearts[this.health]!=null){
			this.hearts[this.health].width/=product
			this.hearts[this.health].height/=product
			this.hearts[this.health].isFull = false
		}

		this.health--

		if(this.hearts[this.health]!=null){
			this.hearts[this.health].width *= product
			this.hearts[this.health].height *= product
		}
		}
		else{
			console.log("Dead", this.health) // Test
		}
	}
	getHeal(){
		let product = 1.2
		if(this.health < this.max-1){
		if(this.hearts[this.health]!=null){
			this.hearts[this.health].width/=product
			this.hearts[this.health].height/=product
		}
			
		this.health++
			
		if(this.hearts[this.health]!=null){
			this.hearts[this.health].width *= product
			this.hearts[this.health].height *= product
			this.hearts[this.health].isFull = true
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