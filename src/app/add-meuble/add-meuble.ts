import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import{ActivatedRoute, Router} from '@angular/router';
import { meuble } from '../model/meuble.model';
import { meubleService } from '../service/meuble';
@Component({
  selector: 'app-add-meuble',
  imports: [FormsModule],
  templateUrl: './add-meuble.html',
})
export class Addmeuble implements OnInit {
  newmeuble = new meuble();
  msg! : String;
  constructor(private meubleService : meubleService, private ActivatedRoute:ActivatedRoute,private route:Router){
  }
  ngOnInit(): void {
  }
  addmeuble():void{
    this.meubleService.addmeuble(this.newmeuble);
    this.msg="meuble "+this.newmeuble.nommeuble+" ajouté avec successé"
    this.route.navigate(['meuble']);
  }
}
