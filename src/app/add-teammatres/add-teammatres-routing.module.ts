import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AddTeammatresPage } from './add-teammatres.page';

const routes: Routes = [
  {
    path: '',
    component: AddTeammatresPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AddTeammatresPageRoutingModule {}
