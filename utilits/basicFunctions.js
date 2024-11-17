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