import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";

actor {
  type ProductId = Nat;

  type Category = {
    #men;
    #women;
    #newArrivals;
  };

  type Product = {
    id : ProductId;
    name : Text;
    category : Category;
    price : Nat;
    description : Text;
  };

  module Product {
    public func compare(p1 : Product, p2 : Product) : { #less; #equal; #greater } {
      Nat.compare(p1.id, p2.id);
    };

    public func compareByName(p1 : Product, p2 : Product) : { #less; #equal; #greater } {
      Text.compare(p1.name, p2.name);
    };
  };

  type CartItem = {
    product : Product;
    quantity : Nat;
  };

  let products = Map.empty<ProductId, Product>();
  let cart = Map.empty<ProductId, CartItem>();

  public shared ({ caller }) func addProduct(product : Product) : async () {
    if (products.containsKey(product.id)) {
      Runtime.trap("Product already exists");
    };
    products.add(product.id, product);
  };

  public query ({ caller }) func getProduct(id : ProductId) : async Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray().sort(Product.compareByName);
  };

  public query ({ caller }) func getProductsByCategory(category : Category) : async [Product] {
    let filtered = products.values().toArray().filter(
      func(product) { product.category == category }
    );
    filtered.sort(Product.compareByName);
  };

  public shared ({ caller }) func addToCart(productId : ProductId, quantity : Nat) : async () {
    if (quantity == 0) {
      Runtime.trap("Quantity must be greater than zero");
    };
    let product = switch (products.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?prod) { prod };
    };
    let newCartItem = {
      product;
      quantity;
    };
    cart.add(productId, newCartItem);
  };

  public shared ({ caller }) func removeFromCart(productId : ProductId) : async () {
    if (cart.containsKey(productId)) {
      cart.remove(productId);
    } else {
      Runtime.trap("Product is not in the cart");
    };
  };

  public query ({ caller }) func getCart() : async [CartItem] {
    cart.values().toArray();
  };

  public shared ({ caller }) func clearCart() : async () {
    cart.clear();
  };
};
