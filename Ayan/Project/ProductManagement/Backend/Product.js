export class Product{
    constructor(productid,productname,price,qty ){
        if(productid!=null && productname!=null){

            this.productid=productid
            this.productname=productname
            this.price=price
            this.qty=qty
        }
    }
}