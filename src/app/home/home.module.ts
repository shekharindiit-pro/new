import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import {SharedModule} from '../services/shared.module';
import { IonicModule } from "@ionic/angular";

import { HomePageRoutingModule } from "./home-routing.module";

import { HomePage } from "./home.page";

import { IonicSelectableModule } from 'ionic-selectable';


@NgModule({
  imports: [CommonModule, FormsModule,SharedModule,  IonicModule, HomePageRoutingModule, IonicSelectableModule],
  declarations: [HomePage],
})
export class HomePageModule {}
