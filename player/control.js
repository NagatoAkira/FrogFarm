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
// TEST: There I test work of zoom
// So later when zoom will work correctly clean that
var test = 1
onkeydown = function(event){
if(event.key=='+'){test+=0.01}
if(event.key=='-'){test-=0.01}
camera.zoom(test)
switch(event.keyCode){
	case(87):
		map.key.up = true 
		break
	case(83):
		map.key.down = true 
		break
	case(68):
		map.key.right = true
		break
	case(65):
		map.key.left = true 
		break
	case(38):
		map.key.up = true 
		break
	case(40):
		map.key.down = true
		break
	case(39):
		map.key.right = true 
		break
	case(37):
		map.key.left = true 
		break
}
}

onkeyup = function(event){
switch(event.keyCode){
	case(87):
		map.key.up = false 
		break
	case(83):
		map.key.down = false 
		break
	case(68):
		map.key.right = false
		break
	case(65):
		map.key.left = false 
		break
	case(38):
		map.key.up = false 
		break
	case(40):
		map.key.down = false
		break
	case(39):
		map.key.right = false 
		break
	case(37):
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
onwheel = function(event){
mouse.scroll = event.deltaY > 0 ? -1 : 1	
}
