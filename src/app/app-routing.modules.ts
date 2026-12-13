import { Component, NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ProductDashboardComponent } from "./component/product-dashboard/product-dashboard.component";
import { HomeDashboardComponent } from "./component/home-dashboard/home-dashboard.component";
import { UserDashboardComponent } from "./component/user-dashboard/user-dashboard.component";
import { FairsDashboardComponent } from "./component/fairs-dashboard/fairs-dashboard.component";
import { NgControlStatus } from "@angular/forms";
import { SignUpComponent } from "./component/sign-up/sign-up.component";




const routes: Routes =[

  {  
    path: '',
    component: HomeDashboardComponent
  },
  {
    path: 'home',
    component: HomeDashboardComponent
  },
  {
    path: 'product',
    component: ProductDashboardComponent
  },
  {
    path: 'user',
    component: UserDashboardComponent
  },
  {
    path: 'fairs',
    component: FairsDashboardComponent
  },
  {
    path: 'signUp',
    component: SignUpComponent
  }


]

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule{}



