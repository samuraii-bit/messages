import { Blockchain, SandboxContract, TreasuryContract } from '@ton/sandbox';
import { toNano } from '@ton/core';
import { BulkAdder } from '../build/BulkAdder/BulkAdder_BulkAdder';
import { Counter } from "../build/Counter/Counter_Counter";
import '@ton/test-utils';

describe('BulkAdder', () => {
    let blockchain: Blockchain;
    let deployer: SandboxContract<TreasuryContract>;
    let bulkAdder: SandboxContract<BulkAdder>;
    let counter: SandboxContract<Counter>;

    beforeEach(async () => {
        blockchain = await Blockchain.create();

        bulkAdder = blockchain.openContract(await BulkAdder.fromInit());
        counter = blockchain.openContract(await Counter.fromInit(1n, 0n));

        deployer = await blockchain.treasury('deployer');

        const bulkAdderDeployResult = await bulkAdder.send(
            deployer.getSender(),
            {
                value: toNano('0.5'),
            },
            null
        );

        expect(bulkAdderDeployResult.transactions).toHaveTransaction({
            from: deployer.address,
            to: bulkAdder.address,
            deploy: true,
            success: true,
        });

        const counterDeployResult = await counter.send(
            deployer.getSender(),
            {
                value: toNano('0.5'),
            },
            null
        );

        expect(counterDeployResult.transactions).toHaveTransaction({
            from: deployer.address,
            to: counter.address,
            deploy: true,
            success: true,
        });
    });

    it('should deploy', async () => {
        // the check is done inside beforeEach
        // blockchain and bulkAdder are ready to use
    });

    it("Should increment to target", async() => {
        const result = await bulkAdder.send(
            deployer.getSender(),
            {
                value: toNano("0.2")
            },
            {
                $$type: "Reach",
                counter: counter.address,
                target: 10n
            }
        );
        console.log("events amount - ", result.events.length)

        const count = await counter.getCounter();
        expect(count).toEqual(10n);
        
    });
});
