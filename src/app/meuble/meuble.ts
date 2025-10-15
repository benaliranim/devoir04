import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { meuble } from '../model/meuble.model';
import { meubleService } from '../service/meuble';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-meuble',
  imports: [CommonModule,RouterLink],
  standalone: true,
  templateUrl: './meuble.html',
})
export class meubleComponent implements OnInit {
  meubles : meuble[];
  constructor(private meubleService : meubleService){
    this.meubles=meubleService.listmeuble()
  }
 ngOnInit(): void {
   
 }
 supprimermeuble(meuble : meuble) : void{
  this.meubleService.supprimermeuble(meuble);
 }
 
}
