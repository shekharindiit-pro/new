import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EditprospectPage } from './editprospect.page';

const routes: Routes = [
  {
    path: '',
    component: EditprospectPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EditprospectPageRoutingModule {}
