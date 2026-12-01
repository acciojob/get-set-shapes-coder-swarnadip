//complete this code
class Rectangle {
	constructor(width, heigth){
		this._width=width;
		this.height=height;
	}
	get width(){
		return this._width;
	}
	get height(){
		return this._height;
	}

	getArea(){
		return this._height*this._width;
	}
}

class Square extends Rectangle {
	constructor(side){
		super(side,side);
	}
	getPerimiter(){
		return 4*this._side; 
	}
}

// Do not change the code below this line
window.Rectangle = Rectangle;
window.Square = Square;
