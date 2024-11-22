class EnvironmentObject{
	constructor(x,y,w,h,hp,image){
		this.self = new GameObject(x,y,w,h)
		this.self.tag = "environmentobject"

		this.self.hp = hp //Health Points
	}
}