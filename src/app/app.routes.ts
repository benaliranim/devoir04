import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Addmeuble } from './add-meuble/add-meuble';
import { meubleComponent } from './meuble/meuble';
import { Updatemeuble } from './update-meuble/update-meuble';

export const routes: Routes = [
    {path:"meuble",component:meubleComponent},
    {path:"add-meuble",component:Addmeuble},
    {path:"update-meuble/:id",component:Updatemeuble},
    {path:"",redirectTo:"meuble",pathMatch:"full"}
];
