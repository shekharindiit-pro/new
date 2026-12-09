import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ManageProfile2PageRoutingModule } from './manage-profile2-routing.module';

import { ManageProfile2Page } from './manage-profile2.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ManageProfile2PageRoutingModule
  ],
  declarations: [ManageProfile2Page]
})
export class ManageProfile2PageModule {}
