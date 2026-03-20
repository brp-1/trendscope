import Time "mo:core/Time";
import Int "mo:core/Int";
import Order "mo:core/Order";
import VarArray "mo:core/VarArray";
import Text "mo:core/Text";

actor {
  type TopicComparison = {
    topic1 : Text;
    topic2 : Text;
    timestamp : Time.Time;
  };

  module TopicComparison {
    public func compareByTimestamp(d1 : TopicComparison, d2 : TopicComparison) : Order.Order {
      Int.compare(d1.timestamp, d2.timestamp);
    };
  };

  type SavedProduct = {
    id : Text;
    name : Text;
    platform : Text;
    price : Text;
    rating : Float;
    imageUrl : Text;
    productUrl : Text;
    savedAt : Time.Time;
  };

  let popularTopics = [
    "AI",
    "Electric Vehicles",
    "Crypto",
    "Fitness",
    "Remote Work",
    "Plant Based Diet",
    "NFTs",
    "Solar Energy",
    "Mental Health",
    "Gaming",
  ];

  let productSuggestions = [
    "iPhone 15",
    "Nike Air Max",
    "MacBook Pro",
    "Sony Headphones",
    "Samsung TV",
    "Coffee Maker",
    "Yoga Mat",
    "Gaming Chair",
    "Air Purifier",
    "Wireless Earbuds",
    "Smart Watch",
    "Laptop Stand",
    "Mechanical Keyboard",
    "LED Desk Lamp",
    "Protein Powder",
  ];

  var savedComparisons = VarArray.empty<TopicComparison>();
  var savedProducts = VarArray.empty<SavedProduct>();

  public type AddComparisonParams = {
    topic1 : Text;
    topic2 : Text;
  };

  public shared ({ caller = _ }) func addComparison(params : AddComparisonParams) : async () {
    let comparison : TopicComparison = {
      topic1 = params.topic1;
      topic2 = params.topic2;
      timestamp = Time.now();
    };
    let size = savedComparisons.size();
    savedComparisons[size] := comparison;
  };

  public query ({ caller = _ }) func getAllComparisons() : async [TopicComparison] {
    savedComparisons.toArray().sort(TopicComparison.compareByTimestamp);
  };

  public query ({ caller = _ }) func getPopularTopics() : async [Text] {
    popularTopics;
  };

  public query ({ caller = _ }) func getProductSuggestions() : async [Text] {
    productSuggestions;
  };

  public type SaveProductParams = {
    id : Text;
    name : Text;
    platform : Text;
    price : Text;
    rating : Float;
    imageUrl : Text;
    productUrl : Text;
  };

  public shared ({ caller = _ }) func saveProduct(params : SaveProductParams) : async () {
    let existing = savedProducts.toArray().find(func(p : SavedProduct) : Bool { p.id == params.id });
    switch (existing) {
      case (?_) { /* already saved, skip */ };
      case null {
        let product : SavedProduct = {
          id = params.id;
          name = params.name;
          platform = params.platform;
          price = params.price;
          rating = params.rating;
          imageUrl = params.imageUrl;
          productUrl = params.productUrl;
          savedAt = Time.now();
        };
        let size = savedProducts.size();
        savedProducts[size] := product;
      };
    };
  };

  public query ({ caller = _ }) func getSavedProducts() : async [SavedProduct] {
    savedProducts.toArray();
  };

  public shared ({ caller = _ }) func removeProduct(id : Text) : async () {
    let filtered = savedProducts.toArray().filter(func(p : SavedProduct) : Bool { p.id != id });
    savedProducts := VarArray.empty<SavedProduct>();
    for (p in filtered.vals()) {
      let size = savedProducts.size();
      savedProducts[size] := p;
    };
  };
};
