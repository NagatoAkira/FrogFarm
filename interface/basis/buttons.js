class Button{
	constructor(x,y,width,height,text,icon){
		this.x = x
		this.y = y

		this.width = width
		this.height = height

		this.icon = new Image()
		if(icon!=null){this.icon.src=icon}

		this.text = text==null ? "none":text // Text which drawn in button

		this.isVisible = true
		this.isClickable = true // Can we click on button 

		this.isActive = {by:{press:false, click:false}} // Check click to activate
		this.isOverlap = false
	}
	isActivated(by="click"){
		let check
		if(by=="click"){check = mouse.isClicked}
		if(by=="press"){check = mouse.isPressed}
		if(check){
			if(mouse.x > this.x-this.width/2 && mouse.x < this.x+this.width/2){
			if(mouse.y > this.y-this.height/2 && mouse.y < this.y+this.height/2){
				return true
			}
			}
		}	
		return false
	}
	isOverlapped(){ // If mouse overlap button
		if(mouse.x > this.x-this.width/2 && mouse.x < this.x+this.width/2){
		if(mouse.y > this.y-this.height/2 && mouse.y < this.y+this.height/2){
			return true
		}
		}
		return false
	}
	drawGizmos(){
		if(this.isVisible){
			ctx.strokeStyle = "blue"
			ctx.strokeRect(this.x-this.width/2, this.y-this.height/2, this.width, this.height) 
		}
	}
	drawText(){
		let size = ctx.measureText(this.text) // Text size in pixels
		ctx.fillStyle = 'black'
		ctx.fillText(this.text, this.x-size.width/2, this.y+2)
	}
	drawIcon(){
		let w,h
		let size01 = this.width>this.height ? this.height : this.width
		let size02 = this.icon.width>this.icon.height ? this.icon.width : this.icon.height
		if(size02 == this.icon.width){
			w = size01
			h = this.icon.height/size02*size01
		}else{
			w = this.icon.width/size02*size01
			h = size01
		}
		ctx.drawImage(this.icon, this.x-w/2, this.y-h/2, w, h)
	}
	drawOverlap(state=this.isActive, color = 'black'){ // Draw Light if mouse overlap button
		if(state){
			ctx.globalAlpha = 0.3
			ctx.fillStyle = color
			ctx.fillRect(this.x-this.width/2, this.y-this.height/2,this.width,this.height)
			ctx.globalAlpha = 1
		}
	}
	update(){
		// Inner Functional
		this.isActive.by.click = this.isActivated('click')
		this.isActive.by.press = this.isActivated('press')
		this.isOverlap = this.isOverlapped()
		// Draw
		if(!this.isClickable){
			ctx.globalAlpha = 0.6
		}
		this.drawGizmos()
		if(this.icon.src==''){
			this.drawText()
		}else{
			this.drawIcon()
		}
		this.drawOverlap(this.isActive.by.press, 'black')
		this.drawOverlap(this.isOverlap, 'white')
		ctx.globalAlpha = 1
	}
}

class ButtonLink{ // Open Windows
	constructor(windowo,x,y,width,height,text,icon){
		this.button = new Button(x,y,width,height,text,icon)
		this.window = windowo
	}
	update(){
		this.window.update()
		this.button.update()
		if(this.button.isActive.by.click){
			this.window.isVisible = !this.window.isVisible
		}
	}
}