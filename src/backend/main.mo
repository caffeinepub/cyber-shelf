import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Order "mo:core/Order";

actor {
  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    priceCents : Nat;
    category : Text;
    features : [Text];
  };

  module Product {
    public func compare(p1 : Product, p2 : Product) : Order.Order {
      Nat.compare(p1.id, p2.id);
    };
  };

  let products = Map.fromIter<Nat, Product>([
    (
      1,
      {
        id = 1;
        name = "AirPods (3rd generation)";
        description = "Spatial audio with dynamic head tracking. Sweat and water resistant (IPX4).";
        priceCents = 17900;
        category = "Wireless Earbuds";
        features = [
          "6 hours of listening on single charge",
          "Up to 30 hours total with MagSafe Charging Case",
          "Powered by Apple H1 chip",
        ];
      },
    ),
    (
      2,
      {
        id = 2;
        name = "AirPods Pro (2nd generation)";
        description = "Active Noise Cancellation reduces unwanted background noise. Up to 2x more noise cancellation. Transparency mode.";
        priceCents = 24900;
        category = "Wireless Earbuds";
        features = [
          "Active Noise Cancellation",
          "Transparency Mode",
          "Spatial audio with dynamic head tracking",
          "6 hours of listening time",
          "Up to 30 hours total with MagSafe Charging Case",
          "Powered by Apple H2 chip",
        ];
      },
    ),
    (
      3,
      {
        id = 3;
        name = "AirPods Max";
        description = "High-fidelity audio with Adaptive EQ. Active Noise Cancellation and Transparency mode.";
        priceCents = 54900;
        category = "Over-ear Headphones";
        features = [
          "Active Noise Cancellation",
          "Transparency Mode",
          "Spatial audio with dynamic head tracking",
          "20 hours of listening time with Active Noise Cancellation on",
          "Apple-designed dynamic driver",
        ];
      },
    ),
  ].values());

  public query ({ caller }) func getProduct(id : Nat) : async Product {
    switch (products.get(id)) {
      case (null) {
        Runtime.trap("Product with id " # id.toText() # " does not exist.");
      };
      case (?product) { product };
    };
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray().sort();
  };
};
