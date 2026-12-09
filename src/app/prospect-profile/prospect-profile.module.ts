import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {SharedModule} from '../services/shared.module';
import { IonicModule } from '@ionic/angular';

import { ProspectProfilePageRoutingModule } from './prospect-profile-routing.module';

import { ProspectProfilePage } from './prospect-profile.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    ProspectProfilePageRoutingModule
  ],
  declarations: [ProspectProfilePage]
})
export class ProspectProfilePageModule {}
