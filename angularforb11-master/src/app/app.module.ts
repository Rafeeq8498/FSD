import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { UserdashboardComponent } from './components/user/userdashboard/userdashboard.component';
import { ViewproductsComponent } from './components/user/viewproducts/viewproducts.component';
import { ViewordersComponent } from './components/user/vieworders/vieworders.component';
import { WishlistComponent } from './components/user/wishlist/wishlist.component';
import { ProductDetailsComponent } from './components/user/product-details/product-details.component';
import { AViewProductsComponent} from './components/admin/view-products/view-products.component';
import { AddProductsComponent } from './components/admin/add-products/add-products.component';
import { ManageProductsComponent } from './components/admin/manage-products/manage-products.component';
import { ManageOrdersComponent } from './components/admin/manage-orders/manage-orders.component';
import { HomeComponent } from './components/home/home.component';
import { AdmindashboardComponent } from './components/admin/admindashboard/admindashboard.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CartComponent } from './components/user/cart/cart.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    UserdashboardComponent,
    ViewproductsComponent,
    ViewordersComponent,
    WishlistComponent,
    ProductDetailsComponent,
    AViewProductsComponent,
    AddProductsComponent,
    ManageProductsComponent,
    ManageOrdersComponent,
    HomeComponent,
    AdmindashboardComponent,
    CartComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
