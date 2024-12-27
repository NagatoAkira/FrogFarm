class ZoomButtons{
	constructor(x,y){
		this.x = x
		this.y = y 

		this.zoom = {}
		this.zoom.in = new Button(this.x,this.y-25,40,40,"+")
		this.zoom.out = new Button(this.x,this.y+25,40,40,"-")

		this.scale = 1

		this.borders = {low:0.7,high:1.5}
	}
	activate(){
		if(this.zoom.in.isActive.by.press && this.scale<this.borders.high){
			this.scale+=0.01
		}
		if(this.zoom.out.isActive.by.press && this.scale>this.borders.low){
			this.scale-=0.01
		}
		camera.zoom(this.scale)
	}
	update(){
		this.activate()

		this.zoom.in.update()
		this.zoom.out.update()
	}
}