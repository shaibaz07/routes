import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { HomeDashboardComponent } from './component/home-dashboard/home-dashboard.component';
import { UserDashboardComponent } from './component/user-dashboard/user-dashboard.component';
import { ProductDashboardComponent } from './component/product-dashboard/product-dashboard.component';
import { FairsDashboardComponent } from './component/fairs-dashboard/fairs-dashboard.component';
import { RouterModule } from '@angular/router';
import { AppRoutingModule } from './app-routing.modules';
import { NavbarComponent } from './component/navbar/navbar.component';


@NgModule({
  declarations: [
    AppComponent,
    HomeDashboardComponent,
    UserDashboardComponent,
    ProductDashboardComponent,
    FairsDashboardComponent,
    NavbarComponent
  ],
  imports: [
    BrowserModule,
    RouterModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
