import { Injectable } from '@angular/core';
import { meuble } from '../model/meuble.model';


@Injectable({
  providedIn: 'root'
})
export class meubleService {
   meubles: meuble[];
  constructor() {
    this.meubles = [
      {
        idmeuble: 1,
        nommeuble: 'PC Asus',
        prixmeuble: 3000.6,
        dateCreation: new Date('01/14/2011'),
      },
      {
        idmeuble: 2,
        nommeuble: 'Imprimante Epson',
        prixmeuble: 450,
        dateCreation: new Date('12/17/2010'),
      },
      {
        idmeuble: 3,
        nommeuble: 'Tablette Samsung',
        prixmeuble: 900.123,
        dateCreation: new Date('02/20/2020'),
      },
    ];
  }
  listmeuble() : meuble[]{
    return this.meubles;
  }
  addmeuble(nwmeuble : meuble): void{
    this.meubles.push(nwmeuble);
  }
  supprimermeuble(meuble : meuble) : void{
  let conf=confirm("vous etes sur ?");
  if (conf) {
    const index=this.meubles.indexOf(meuble);
  if (index>-1) {
    this.meubles.splice(index,1);
  }
  }
 }
 consultermeuble(id:number): meuble{
  return this.meubles.find(p => p.idmeuble == id)!;

}
updatemeuble(prod: meuble){
 const index = this.meubles.indexOf(prod, 0);
 if (index > -1) {
    this.meubles.splice(index, 1);
    this.meubles.splice(index,0,prod);
  }
 }
}
