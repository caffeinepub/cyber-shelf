import Map "mo:core/Map";
import Principal "mo:core/Principal";

module {
  // Types for old stable fields
  type OldActor = {
    products : Map.Map<Nat, { id : Nat; name : Text; description : Text; priceCents : Nat; category : Text; features : [Text] }>;
  };

  // Types for new stable fields
  type NewProduct = {
    id : Nat;
    name : Text;
    description : Text;
    priceCents : Nat;
    category : Text;
    features : [Text];
  };

  type NewUserProfile = {
    name : Text;
  };

  type NewActor = {
    products : Map.Map<Nat, NewProduct>;
    userProfiles : Map.Map<Principal, NewUserProfile>;
  };

  public func run(old : OldActor) : NewActor {
    {
      products = old.products;
      userProfiles = Map.empty<Principal, NewUserProfile>();
    };
  };
};
