class EnergyBar{
	constructor(x,y,energy){
		this.x = x
		this.y = y

		this.energy = energy
		this.max = energy

		this.step = 1.8

		this.icon = new EnergyIcon(this.x,this.y,30,30)
	}
	drawLine(){
		ctx.lineWidth = 10
		// Draw full Energy Bar
		ctx.beginPath()
		ctx.lineCap = "round"
		ctx.strokeStyle = "#045A35"
		ctx.moveTo(this.x, this.y)
		ctx.lineTo(this.x+this.max*this.step, this.y)
		ctx.stroke()
		ctx.closePath()
		// Draw Active Space of Bar
		ctx.beginPath()
		ctx.strokeStyle = "#079055"
		ctx.moveTo(this.x, this.y)
		ctx.lineTo(this.x+this.energy*this.step, this.y)
		ctx.stroke()
		ctx.closePath()
		ctx.lineWidth = 1
	}
	draw(){
		this.drawLine()
		this.icon.draw()
	}
	iconPositionUpdate(){
		this.icon.moveTo(this.x+this.energy*this.step, this.y)
	}
	exchangeHeartToFullBar(){
		if(this.energy < 0){
			this.energy = this.max
			healthbar.getDamage()
		}
	}
	exchangeEnergyToOneHeart(){
		if(healthbar.health+1 < healthbar.max){
			if(this.energy > this.max){
				this.energy = this.energy-this.max
				healthbar.getHeal()
			}
		}
	}
	keepMax(){
		if(this.energy > this.max){
			this.energy = this.max
		}
	}
	process(){
		if(healthbar.health > -1){
			this.energy-=0.05
		}else{
			this.energy = 0
		}
	}
	update(){
		this.exchangeHeartToFullBar()
		this.exchangeEnergyToOneHeart()
		this.keepMax()

		//this.process()

		this.iconPositionUpdate()
		this.draw()
	}
}
class EnergyIcon{
	constructor(x,y,width,height){
		this.x = x
		this.y = y

		this.width = width
		this.height = height

		this.image = new Image()
		this.image.src = "sprites/interface/energy.svg"
	}
	moveTo(x,y){ // Update Position in Space
		this.x = x
		this.y = y
	}	
	draw(){
		ctx.drawImage(this.image, this.x-this.width/2, this.y-this.height/2, this.width, this.height)
	}
}
