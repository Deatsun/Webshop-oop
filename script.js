function WebshopItem(name, manufacture, nprice){
    this.name = name;
    this.manufacture = manufacture;
    this.nprice = price;
}

WebshopItem.prototype.bPrice = function(){
    return Math.round(this.nprice * 1.27);
};

WebshopItem.prototype.writing = function(){
    return `${this.name} ${this.manufacture} : ${this.nprice}$ (Bp: ${this.bPrice()}$ )`;
}

document.getElementById