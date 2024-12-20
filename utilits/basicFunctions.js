// Function for clear screen from drawed objects to draw new
function gameUpdate(color = "#FFFFFF"){
	ctx.fillStyle = color
	ctx.fillRect(0,0,canvas.width,canvas.height)
}
// Function to get device type
function getDeviceType() {  
    const userAgent = navigator.userAgent;  
    if (/Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile/i.test(userAgent)) {  
        return 'Mobile';  
    } else {  
        return 'Desktop';  
    }  
}
// Get Distance between two dots in space
function getDistance(x1,y1,x2,y2){
	return Math.sqrt((x2-x1)**2+(y2-y1)**2)
}
// Get Vector between two dots in space
function getVector(x1,y1,x2,y2){
	let dist = getDistance(x1,y1,x2,y2)
	if(dist!=0){
		return {x:(x2-x1)/dist,y:(y2-y1)/dist}
	}else{
		return {x:0,y:0}
	}
}
// Draw Circle
function drawCircle(x,y,radius){
ctx.strokeStyle = 'green'
ctx.beginPath()
ctx.arc(x,y,radius,0,Math.PI*2)
ctx.stroke()
ctx.closePath()
}

// Timer but instead seconds - frames
class FrameTimer{
	constructor(timerEnd){
		this.frames = 0
		this.max = timerEnd
	}
	activate(){
		if(this.max>this.frames){
			this.frames++
		}
	}
	recharge(){
		this.frames = 0
	}
}