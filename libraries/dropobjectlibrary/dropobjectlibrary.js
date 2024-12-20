class DropObjectLibrary{
	constructor(){
		// Add Object like below example
		// {DropObject Name: {"link":Link to Image file, "width":Number, "height":Number}}
		this.content = {}

		this.guildlines = {width:30, height:30}
		
	}
	add(name,link,width=this.guildlines.width,height=this.guildlines.height){
		this.content[name] = {"link":link, "width":width, "height":height}
	}
	read(name,x,y,dir=20){
		let temp = this.content[name]
		if(temp==null){return}
		return (new DropObject(name,x,y,temp.width,temp.height,dir,temp.link))
	}
}
const DropObjectLib = new DropObjectLibrary()
DropObjectLib.add("wood","sprites/items/wood.svg")
DropObjectLib.add("berrybush","sprites/nature/berry_bush.svg")