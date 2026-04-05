import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Migration "migration";
import Order "mo:core/Order";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

(with migration = Migration.run)
actor {
  // Include the access control state and methods
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Type
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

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
        name = "Premium Airpods Pro 2";
        description = "Top-of-the-line wireless earbuds with active noise cancellation, adaptive transparency, and personalized spatial audio.";
        priceCents = 195_000;
        category = "earbuds";
        features = [
          "Active Noise Cancellation",
          "Adaptive Transparency mode",
          "Personalized Spatial Audio",
          "Up to 6 hours listening time",
          "MagSafe Charging Case",
          "IP68 dust & water resistant",
        ];
      },
    ),
    (
      2,
      {
        id = 2;
        name = "Cyber Transparent Earbuds";
        description = "Futuristic black transparent wireless earbuds with a glossy semi-transparent smoky charging case featuring a front LED display showing battery percentage.";
        priceCents = 175_000;
        category = "earbuds";
        features = [
          "LED battery display on case",
          "Semi-transparent smoky design",
          "Futuristic premium aesthetic",
          "L/R channel indicators",
          "Deep bass sound profile",
          "Long battery life",
        ];
      },
    ),
  ].values());

  type Order = {
    id : Nat;
    customerName : Text;
    customerPhone : Text;
    items : [OrderItem];
    totalCents : Nat;
    createdAt : Int;
    status : Text;
  };

  type OrderInput = {
    customerName : Text;
    customerPhone : Text;
    items : [OrderItem];
    totalCents : Nat;
  };

  type OrderItem = {
    productId : Nat;
    productName : Text;
    quantity : Nat;
    priceCents : Nat;
  };

  type ProductOrder = {
    id : Nat;
    productId : Nat;
    quantity : Nat;
    priceCents : Nat;
    totalPrice : Nat;
  };

  module OrderInput {
    public func compare(o1 : OrderInput, o2 : OrderInput) : Order.Order {
      Nat.compare(o1.totalCents, o2.totalCents);
    };
  };

  var nextOrderId = 1;

  let orders = Map.empty<Nat, Order>();

  // User Profile Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Product Functions - accessible to everyone including guests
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

  // Order Submission - accessible to everyone including guests
  public shared ({ caller }) func submitOrder(customerName : Text, customerPhone : Text, items : [OrderItem], totalCents : Nat) : async Order {
    if (customerName == "" or customerPhone == "" or items.size() == 0 or totalCents == 0) {
      Runtime.trap("Order data is invalid. Try again with valid values.");
    };
    let orderId = nextOrderId;
    let order : Order = {
      id = orderId;
      customerName;
      customerPhone;
      items;
      totalCents;
      createdAt = Time.now();
      status = "pending";
    };
    orders.add(orderId, order);
    nextOrderId += 1;
    order;
  };

  // Admin-only get all orders function
  public query ({ caller }) func getAllOrders() : async [Order] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can access all orders");
    };
    orders.values().toArray();
  };
};
