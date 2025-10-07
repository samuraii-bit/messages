// Since v1.6.0, Tact has a contract parameters syntax that can supersede
// lazy initialization by init() for all contracts that do not require specific on-chain
// deployment logic that must be run only once in the `init()` function.
//
// Note that the empty parameter list above is still a parameter list,
// meaning that the contract won't have an implicit or explicit `init(){:tact}` function
// and will enjoy storage write optimizations and use less gas overall.
//
// See: https://docs.tact-lang.org/book/contracts/#parameters

message Reach {
    counter: Address;
    target: Int as uint32;
}

message Add {
    amount: Int as uint32;
}

contract BulkAdder {
    // Empty receiver for the deployment,
    // which expects the `null` message body
    target: Int as uint32 = 0;
    
    receive () {

    }

    // step 1
    receive(msg: Reach) {
        // require(msg.target >= 10, "target must be gtreater than or equal 10");
        if (msg.target < 10) {
            throw(123);
        }
        // Forward the remaining value in the
        // incoming message back to the sender
        self.target = msg.target;

        send(SendParameters{
            to: msg.counter,
            value: 0,
            mode: SendRemainingValue + SendIgnoreErrors,
            body: "query".asComment()
        })
    }

    // step 3
    receive(msg: Add) {
        if (self.target > msg.amount) {
            send(SendParameters{
                to: sender(),
                value: 0,
                mode: SendRemainingValue + SendIgnoreErrors,
                body: "increment".asComment()
            })
        }
    }
}
