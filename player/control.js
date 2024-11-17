const mouse = {x:0, y:0, isPressed:false, isClicked:false}
var map = {key:{up:false, down:false, right:false, left:false}, dir:{x:0, y:0}} 

function defineMapDirection(){
	if(!(map.key.up && map.key.down)){
		if(map.key.up){
			map.dir.y = 1 
		}
		if(map.key.down){
			map.dir.y = -1
		}
	}
	if(!(map.key.right && map.key.left)){
		if(map.key.right){
			map.dir.x = 1
		}

		if(map.key.left){
			map.dir.x = -1
		}
	}
	if(!map.key.up && !map.key.down){
		map.dir.y = 0
	}
	if(!map.key.right && !map.key.left){
		map.dir.x = 0
	}
}

onkeydown = function(event){
switch(event.key){
	case("ArrowUp"):
		map.key.up = true 
		break
	case("ArrowDown"):
		map.key.down = true 
		break
	case("ArrowRight"):
		map.key.right = true
		break
	case("ArrowLeft"):
		map.key.left = true 
		break
	case("w"):
		map.key.up = true 
		break
	case("s"):
		map.key.down = true
		break
	case("d"):
		map.key.right = true 
		break
	case("a"):
		map.key.left = true 
		break
}
}

onkeyup = function(event){
switch(event.key){
	case("ArrowUp"):
		map.key.up = false 
		break
	case("ArrowDown"):
		map.key.down = false 
		break
	case("ArrowRight"):
		map.key.right = false
		break
	case("ArrowLeft"):
		map.key.left = false 
		break
	case("w"):
		map.key.up = false 
		break
	case("s"):
		map.key.down = false
		break
	case("d"):
		map.key.right = false 
		break
	case("a"):
		map.key.left = false 
		break
}
}

onmousemove = function(event) {
mouse.x = event.clientX
mouse.y = event.clientY
}
onmousedown = function(event){
mouse.isPressed = true
}
onmouseup = function(event){
mouse.isPressed = false
mouse.isClicked = true	
}
