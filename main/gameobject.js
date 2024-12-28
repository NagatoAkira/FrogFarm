class GameObject{
	constructor(x=0,y=0,width=0,height=0,images={none:{path:"none",x:0,y:0}},animations={none:{path:"none",frames:0,w:0,h:0,x:0,y:0}}){
		this.id = parseInt(10**16*Math.random())

		this.x = x
		this.y = y

		this.width = width
		this.height = height

		

		this.circle = {x:0, y:0, radius:this.width<this.height ? this.width/2 : this.height/2, isVisible:true} // Local parameters

		this.color = 'green'

		// Static Object (without animation)
		this.images = {}
		for(let img in images){
			if(images['none']!=null){break} // cancel filling 'images' if it is empty
			let param = images[img]
			this.images[img] = {img:new Image(), x:param.x, y:param.y, w:param.w, h:param.h}
			this.images[img].img.src = param.path
		}


		// Dynamic Object (with animation)
		this.animations = {}
		for(let frm in animations){
			if(animations['none']!=null){break} // cancel filling 'animations' if it is empty
			let param = animations[frm]
			this.animations[frm] = {img:new Image(),w:param.w,h:param.h,curr:0,max:param.frames,x:param.x,y:param.y}
			this.animations[frm].img.src = param.path // We put image file into animations for optimization 
		}

		// Deformate image to imitate damage (default must be equal to 1)
		this.imageDeformation = {width:1, height:1} 
		this.imageScale = 1 // This varialble for scale images in camera

		this.flip = false

		this.isVisible = true

		this.collision = {}
		this.collision.type = "round" // can be "round" or "square"

		// This variable will clear this gameobject from all sources
		// It activates in scene and camera objects
		this.isDestroyed = false 

		scene.gameobjects.push(this)
		camera.gameobjects.push(this)
	}
	detectCollisionState(gameobject){
		let gmobj = gameobject
		if(gmobj!=null){
			let dots01,dots02
			if((this.width + this.height)/2 < (gmobj.width+gmobj.height)/2){
				dots01 = {x:[this.x-this.width/2, this.x+this.width/2],y:[this.y-this.height/2,this.y+this.height/2]}
				dots02 = {x:[gmobj.x-gmobj.width/2, gmobj.x+gmobj.width/2],y:[gmobj.y-gmobj.height/2,gmobj.y+gmobj.height/2]}
			}
			else{
				dots01 = {x:[gmobj.x-gmobj.width/2, gmobj.x+gmobj.width/2],y:[gmobj.y-gmobj.height/2,gmobj.y+gmobj.height/2]}
				dots02 = {x:[this.x-this.width/2, this.x+this.width/2],y:[this.y-this.height/2,this.y+this.height/2]}
			}
			for(let x1 in dots01.x){
			x1 = dots01.x[x1]
			for(let y1 in dots01.y){
			y1 = dots01.y[y1]
				if(x1 > dots02.x[0] && x1 < dots02.x[1]){
				if(y1 > dots02.y[0] && y1 < dots02.y[1]){
					return true
				}
				}
			}
			}
			return false
		}
	}
	drawGizmos(){
		ctx.strokeStyle = this.color
		ctx.strokeRect(this.x-this.width/2, this.y-this.height/2, this.width, this.height)
		if(this.circle.isVisible){
			drawCircle(this.x+this.circle.x,this.y+this.circle.y, this.circle.radius)
		}
	}
	draw(name,w,h){
		if(!this.isVisible){return}
		try{
			let img = this.images[name]
			if(w==null || h==null){
				w = img.img.width
				h = img.img.height
			}
			ctx.save()
			ctx.translate(this.x,0)
			if(this.flip){
				ctx.scale(-1, 1);
			}else{
				ctx.scale(1, 1);
			}
			
			ctx.drawImage(img.img,
						  (-w/2+img.x+w*(1-this.imageDeformation.width)/2)*this.imageScale,
						  this.y+(-h/2+img.y+h*(1-this.imageDeformation.height))*this.imageScale,
						  w*this.imageDeformation.width*this.imageScale, h*this.imageDeformation.height*this.imageScale)
			ctx.restore()
		}catch{
		console.log("Something wrong in 'draw' gameobject method")
		return null
		}
	}
	animate(name,w,h,invert=false){
		if(!this.isVisible){return}
		try{
			ctx.save()
			ctx.translate(this.x,0)
			if(this.flip){
				ctx.scale(-1, 1);
			}else{
				ctx.scale(1, 1);
			}
			let anim = this.animations[name]
			let img = anim.img
			if(w==null || h==null){
				w = img.width
				h = img.height
			}
			ctx.drawImage(img,anim.w*parseInt(anim.curr), 0, anim.w, anim.h, 
						  (-w/2+anim.x+w*(1-this.imageDeformation.width)/2)*this.imageScale,
						  this.y+(-h/2+anim.y+h*(1-this.imageDeformation.height))*this.imageScale, 
						  w*this.imageDeformation.width*this.imageScale, h*this.imageDeformation.height*this.imageScale)
			ctx.restore()

			if(invert){
			if(anim.curr <= 0){anim.curr = anim.max-1}
			anim.curr--
			}else{
			if(anim.curr >= anim.max-1){anim.curr = 0}
			anim.curr++
			}
		}catch{
			console.log("Something wrong in 'animate' gameobject method")
			return null
		}
	}
	update(){
		if(!this.isVisible){return}
		this.drawGizmos()
	}
}