function WebshopItem(name, manufacture, nprice){
    this.name = name;
    this.manufacture = manufacture;
    this.nprice = nprice;
}

WebshopItem.prototype.bPrice = function(){
    return Math.round(this.nprice * 1.27);
};

WebshopItem.prototype.writing = function(){
    return `${this.name} ${this.manufacture} : ${this.nprice}$ (Bp: ${this.bPrice()}$ )`;
}

document.getElementById("send").addEventListener("click", function(){

    var name = document.getElementById("name").value;
    var manufacture = document.getElementById("manufacture").value;
    var nprice = document.getElementById("nprice").value;

    var t = new WebshopItem(name, manufacture, nprice);

    var li = document.createElement("li");
    li.appendChild(document.createTextNode(t.writing()));

    document.getElementById("list").appendChild(li);
})