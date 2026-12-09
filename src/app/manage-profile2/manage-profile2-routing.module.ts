import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ManageProfile2Page } from './manage-profile2.page';

const routes: Routes = [
  {
    path: '',
    component: ManageProfile2Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ManageProfile2PageRoutingModule {}
