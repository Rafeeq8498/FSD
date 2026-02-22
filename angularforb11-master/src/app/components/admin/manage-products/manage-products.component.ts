import { Component } from '@angular/core';
import { ProductService } from '../../../services/product.service';

@Component({
  selector: 'app-manage-products',
  templateUrl: './manage-products.component.html',
  styleUrl: './manage-products.component.css'
})
export class ManageProductsComponent {

  products: any;

  constructor(private service: ProductService) {

  }

  ngOnInit() {
    this.service.getProducts().subscribe((res) => {
      this.products = res;
    })
  }
  result: any;
  deleteit(pid: any) {
    this.result = this.service.deleteProducts(pid);
    alert(this.result);
  }
  dummy = {
    productId: "",
    productName: "",
    productDescription: "",
    productPrice: "",
    productImage: ""
  };

  storetodummy(obj: any) {
    this.dummy = obj
    console.log(this.dummy);
  }

  savechanges() {
    this.result = this.service.updateProduct(this.dummy);
    alert(this.result)
  }




}
