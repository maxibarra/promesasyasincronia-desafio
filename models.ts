//import * as jsonfile from "jsonfile";
import {readFile} from "fs/promises"
class Product {
  id: number;
  name: string;
}

class ProductCollection {
  
  async getAll(){
    const res = await readFile("./productos.json", "utf-8");
    const productos = JSON.parse(res);
    return productos;
  }
  /*
   getAll() {
    return jsonfile.readFile("./productos.json").then((productos) => {
      return productos;
    });
  }
  */
  async getById(id:number){
     const productos = await this.getAll();

     return productos.find( prod => prod.id == id)
  }
  /*getById(id: number) {
    return this.getAll().then((productos) => {
      const resultado = productos.find((prod) => {
        return prod.id == id;
      });
      return resultado;
    });
  }
  */
}

export { Product, ProductCollection }

