import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AfterSignupPageRoutingModule } from './after-signup-routing.module';

import { AfterSignupPage } from './after-signup.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AfterSignupPageRoutingModule
  ],
  declarations: [AfterSignupPage]
})
export class AfterSignupPageModule {}
