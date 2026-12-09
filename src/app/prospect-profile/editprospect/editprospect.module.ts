import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EditprospectPageRoutingModule } from './editprospect-routing.module';

import { EditprospectPage } from './editprospect.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EditprospectPageRoutingModule
  ],
  declarations: [EditprospectPage]
})
export class EditprospectPageModule {}
