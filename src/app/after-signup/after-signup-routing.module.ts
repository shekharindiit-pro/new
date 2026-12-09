import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AfterSignupPage } from './after-signup.page';

const routes: Routes = [
  {
    path: '',
    component: AfterSignupPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AfterSignupPageRoutingModule {}
