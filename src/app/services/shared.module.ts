import { NgModule } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { MomentModule } from 'angular2-moment';


@NgModule({
  imports: [
  	CommonModule,MomentModule,
  	IonicModule.forRoot(),
  ],
  declarations: [
     // MomentModule
  ],
  exports: [
     MomentModule
  ]
})

export class SharedModule { }