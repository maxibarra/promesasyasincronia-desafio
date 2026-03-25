import { Product, ProductCollection } from "./models";


class ProductController {
  productos: ProductCollection;

  constructor(){
    this.productos = new ProductCollection();
  }
  processOptions(opciones){
    //{search: 2}
    if(opciones.search){
      return this.productos.getById(opciones.search);
    }else{
      return this.productos.getAll();
    }
  }
}

export {ProductController}