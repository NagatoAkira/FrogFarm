class GameObject{
	constructor(x=0,y=0,width=0,height=0,images={none:{path:"none",x:0,y:0}},animations={none:{path:"none",frames:0,w:0,h:0,x:0,y:0}}){
		this.x = x
		this.y = y

		this.width = width
		this.height = height

		// Static Object (without animation)
		this.images = {}
		for(let img in images){
			let param = images[img]
			this.images[img] = {img:new Image(), x:param.x, y:param.y, w:param.w, h:param.h}
			this.images[img].img.src = param.path
		}

		// Dynamic Object (with animation)
		this.animations = {}
		for(let frm in animations){
			let param = animations[frm]
			this.animations[frm] = {img:new Image(),w:param.w,h:param.h,curr:0,max:param.frames,x:param.x,y:param.y}
			this.animations[frm].img.src = param.path // We put image file into animations for optimization 
		}

		this.flip = false

		scene.gameobjects.push(this)
		camera.gameobjects.push(this)
	}
	drawGizmos(){
		ctx.strokeStyle = "green"
		ctx.strokeRect(this.x-this.width/2, this.y-this.height/2, this.width, this.height)
	}
	draw(name,w,h){
		try{
			ctx.save()
			ctx.translate(this.x,0)
			if(this.flip){
				ctx.scale(-1, 1);
			}else{
				ctx.scale(1, 1);
			}
			let img = this.images[name]
			if(w==null || h==null){
				w = img.img.width
				h = img.img.height
			}
			ctx.drawImage(img.img,-w/2+img.x,this.y-h/2+img.y,w,h)
			ctx.restore()
		}catch{
		return null
		}

	}
	animate(name,w,h,invert=false){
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
			ctx.drawImage(img,anim.w*anim.curr, 0, anim.w, anim.h, -w/2+anim.x,this.y-h/2+anim.y, w, h)
			ctx.restore()

			if(invert){
			if(anim.curr == 0){anim.curr = anim.max-1}
			anim.curr--
			}else{
			if(anim.curr == anim.max-1){anim.curr = 0}
			anim.curr++
			}
		}catch{
			console.log("Something wrong here")
			return null
		}
	}
	update(){
		this.drawGizmos()
	}
}