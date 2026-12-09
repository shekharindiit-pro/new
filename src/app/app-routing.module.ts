import { NgModule } from "@angular/core";
import { PreloadAllModules, RouterModule, Routes } from "@angular/router";

const routes: Routes = [
  {
    path: "",
    redirectTo: "get-started",
    pathMatch: "full",
  },
  {
    path: "folder/:id",
    loadChildren: () =>
      import("./folder/folder.module").then((m) => m.FolderPageModule),
  },
  {
    path: "get-started",
    loadChildren: () =>
      import("./get-started/get-started.module").then(
        (m) => m.GetStartedPageModule
      ),
  },
  {
    path: "before-login",
    loadChildren: () =>
      import("./before-login/before-login.module").then(
        (m) => m.BeforeLoginPageModule
      ),
  },
  {
    path: "login",
    loadChildren: () =>
      import("./login/login.module").then((m) => m.LoginPageModule),
  },
  {
    path: "signup",
    loadChildren: () =>
      import("./signup/signup.module").then((m) => m.SignupPageModule),
  },
  {
    path: "home",
    loadChildren: () =>
      import("./home/home.module").then((m) => m.HomePageModule),
  },
  {
    path: "profile-settings",
    loadChildren: () =>
      import("./profile-settings/profile-settings.module").then(
        (m) => m.ProfileSettingsPageModule
      ),
  },
  {
    path: "opportunities",
    loadChildren: () =>
      import("./opportunities/opportunities.module").then(
        (m) => m.OpportunitiesPageModule
      ),
  },{
    path: "reply-opportunities",
    loadChildren: () =>
      import("./opportunities/opportunities.module").then(
        (m) => m.OpportunitiesPageModule
      ),
  },
  {
    path: "activity-details/:id",
    loadChildren: () =>
      import("./activity-details/activity-details.module").then(
        (m) => m.ActivityDetailsPageModule
      ),
  },
  {
    path: "history",
    loadChildren: () =>
      import("./history/history.module").then((m) => m.HistoryPageModule),
  },
  {
    path: "reply-history",
    loadChildren: () =>
      import("./history/history.module").then((m) => m.HistoryPageModule),
  },
  {
    path: "home2",
    loadChildren: () =>
      import("./home2/home2.module").then((m) => m.Home2PageModule),
  },
  {
    path: "add-teammatres",
    loadChildren: () =>
      import("./add-teammatres/add-teammatres.module").then(
        (m) => m.AddTeammatresPageModule
      ),
  },
  {
    path: "manage-profile",
    loadChildren: () =>
      import("./manage-profile/manage-profile.module").then(
        (m) => m.ManageProfilePageModule
      ),
  },
  {
    path: "manage-profile2",
    loadChildren: () =>
      import("./manage-profile2/manage-profile2.module").then(
        (m) => m.ManageProfile2PageModule
      ),
  },
  {
    path: "prospect-profile/:id",
    loadChildren: () =>
      import("./prospect-profile/prospect-profile.module").then(
        (m) => m.ProspectProfilePageModule
      ),
  },
  {
    path: "prospect-profile-using/:email",
    loadChildren: () =>
      import("./prospect-profile/prospect-profile.module").then(
        (m) => m.ProspectProfilePageModule
      ),
  },
  {
    path: "reply-prospect-profile/:id",
    loadChildren: () =>
      import("./prospect-profile/prospect-profile.module").then(
        (m) => m.ProspectProfilePageModule
      ),
  },
  {
    path: 'after-signup',
    loadChildren: () => import('./after-signup/after-signup.module').then( m => m.AfterSignupPageModule)
  },
  {
    path: 'date-range-calendar',
    loadChildren: () => import('./date-range-calendar/date-range-calendar.module').then( m => m.DateRangeCalendarPageModule)
  },

];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
