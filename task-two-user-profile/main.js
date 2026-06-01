class Product {
  constructor(id, name, price, quantity) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
  }


  getTotalPrice() {
    return this.price * this.quantity;
  }

  
  updateQuantity(qty) {
    this.quantity = qty;
  }


  getProductDetails() {
        return `
    ID: ${this.id}
    Name: ${this.name}
    Price: ${this.price}
    Quantity: ${this.quantity}
    Total Price: ${this.getTotalPrice()}
        `;
    }
    }


   
    const product1 = new Product(
    1,
    "Laptop",
    50000,
    2
    );



    console.log(product1.getProductDetails());

    product1.updateQuantity(5);

    console.log(product1.getProductDetails());