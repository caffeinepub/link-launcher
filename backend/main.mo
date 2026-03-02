import Array "mo:core/Array";
import Runtime "mo:core/Runtime";

actor {
  type Link = {
    displayLabel : Text;
    url : Text;
  };

  var links : [Link] = Array.repeat({ displayLabel = ""; url = "" }, 9);

  public shared ({ caller }) func updateLink(index : Nat, displayLabel : Text, url : Text) : async () {
    if (index >= 9) {
      Runtime.trap("Index must be between 0 and 8");
    };

    links := links.sliceToArray(0, index).concat([ { displayLabel; url } ]).concat(links.sliceToArray(index + 1, links.size()));
  };

  public query ({ caller }) func getLinks() : async [Link] {
    links;
  };
};
