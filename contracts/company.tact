 // Since v1.6.0, Tact has a contract parameters syntax that can supersede
// lazy initialization by init() for all contracts that do not require specific on-chain
// deployment logic that must be run only once in the `init()` function.
//
// Note that the empty parameter list above is still a parameter list,
// meaning that the contract won't have an implicit or explicit `init(){:tact}` function
// and will enjoy storage write optimizations and use less gas overall.
//
// See: https://docs.tact-lang.org/book/contracts/#parameters

message Deposit {
    amount: Int as uint32;
}

contract Company {
    // Empty receiver for the deployment,
    // which expects the `null` message body
    balance: Int as uint32 = 0;


    receive() {
        // Forward the remaining value in the
        // incoming message back to the sender
        cashback(sender());
    }

    receive(msg: Deposit) {
        self.balance += msg.amount;
    }

    get fun balance(): Int {
        return self.balance;
    }
}
