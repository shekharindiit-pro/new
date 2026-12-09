import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AddTeammatresPageRoutingModule } from './add-teammatres-routing.module';

import { AddTeammatresPage } from './add-teammatres.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AddTeammatresPageRoutingModule
  ],
  declarations: [AddTeammatresPage]
})
export class AddTeammatresPageModule {}
