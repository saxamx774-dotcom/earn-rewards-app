import Map "mo:core/Map";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Set "mo:core/Set";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import MixinAuthorization "authorization/MixinAuthorization";
import MixinStorage "blob-storage/Mixin";
import AccessControl "authorization/access-control";
import Storage "blob-storage/Storage";

actor {
  type Profile = {
    name : Text;
    phone : Text;
    email : Text;
    photo : ?Storage.ExternalBlob;
  };

  type KycLevel = {
    #none;
    #mini;
    #full;
  };

  type User = {
    balance : Int;
    referralCode : Text;
    referredBy : ?Principal;
    createdAt : Int;
    currentStreak : Nat;
    lastDailyReward : ?Int;
    lastSpin : ?Int;
    lastScratch : ?Int;
    kycLevel : KycLevel;
    kycData : ?Blob;
    profile : Profile;
  };

  module User {
    public func compare(user1 : User, user2 : User) : Order.Order {
      Text.compare(user1.referralCode, user2.referralCode);
    };

    public func compareByBalance(user1 : User, user2 : User) : Order.Order {
      Int.compare(user1.balance, user2.balance);
    };
  };

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  let users = Map.empty<Principal, User>();
  let flaggedUsers = Set.empty<Principal>();

  public type Entity = { id : Nat };

  public type Amount = {
    value : Int;
    currency : Text;
  };

  public shared ({ caller }) func register(user : Profile) : async Entity {
    // Guest to user upgrade - initialization should always succeed
    let newUser = {
      balance = 10_000;
      referralCode = "HELLO";
      referredBy = null;
      createdAt = Time.now();
      currentStreak = 0;
      lastDailyReward = null;
      lastSpin = null;
      lastScratch = null;
      kycLevel = #none;
      kycData = null;
      profile = user;
    };
    users.add(caller, newUser);
    { id = users.size() };
  };

  public query ({ caller }) func getUserId(user : Principal) : async Entity {
    { id = users.size() };
  };
};
