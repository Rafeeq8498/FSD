import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductService } from '../../../services/product.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-products',
  templateUrl: './add-products.component.html',
  styleUrl: './add-products.component.css'
})
export class AddProductsComponent {


  productForm: FormGroup = new FormGroup({});

  constructor(private fb: FormBuilder, private service: ProductService) {
    this.productForm = this.fb.group({
      productId: ['', Validators.required],
      productName: ['', Validators.required],
      productPrice: ['', Validators.required],
      productDescription: ['', Validators.required],
      productImage: ['', Validators.required]

    })
  }
  result: any;
  addNow() {
    console.log(this.productForm.value);
    this.result = this.service.addProduct(this.productForm.value);

    Swal.fire({
      title: "Success",
      text: this.result,
      icon: "success"
    });
  }



}
