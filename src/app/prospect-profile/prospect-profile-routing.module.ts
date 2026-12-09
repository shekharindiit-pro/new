import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";

import { ProspectProfilePage } from "./prospect-profile.page";

const routes: Routes = [
  {
    path: "",
    component: ProspectProfilePage,
  },
  {
    path: "editprospect",
    loadChildren: () =>
      import("./editprospect/editprospect.module").then(
        (m) => m.EditprospectPageModule
      ),
  },
  {
    path: "editprospect-using",
    loadChildren: () =>
      import("./editprospect/editprospect.module").then(
        (m) => m.EditprospectPageModule
      ),
  },
  {
    path: "replyeditprospect",
    loadChildren: () =>
      import("./editprospect/editprospect.module").then(
        (m) => m.EditprospectPageModule
      ),
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProspectProfilePageRoutingModule {}
