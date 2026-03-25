import * as minimist from "minimist";
import { ProductController } from "./controllers";

function parseaParams(argv){
const resMinimist =  minimist(argv);
if(resMinimist.search){
  //{search:2}
  return {search:resMinimist.search};
}else{
  return {};
}  
}

function main(){
const argumentos = process.argv.slice(2)
const argParseados = parseaParams(argumentos);
const prodController = new ProductController;
prodController.processOptions(argParseados)
.then((res)=>{
  console.log(res);
})
}

main();