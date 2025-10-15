import { Component, OnInit } from '@angular/core';
import { meubleService } from '../service/meuble';
import { ActivatedRoute, Router } from '@angular/router';
import { meuble } from '../model/meuble.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update-meuble',
  imports: [FormsModule,CommonModule],
  templateUrl: './update-meuble.html',
  styles: ``
})
export class Updatemeuble implements OnInit {
  currentmeuble! : meuble;
  constructor(private meubleService : meubleService ,private activatedRoute : ActivatedRoute , private route : Router
  ){
  }
  ngOnInit(): void {
    this.currentmeuble=this.meubleService.consultermeuble(this.activatedRoute.snapshot.params['id'])
  }
  updatemeuble(){
    this.meubleService.updatemeuble(this.currentmeuble);
    this.route.navigate(['meuble']);
  }
 }
