import { Blockchain, SandboxContract, TreasuryContract } from '@ton/sandbox';
import { toNano } from '@ton/core';
import { Company2 } from '../build/Company2/Company2_Company2';
import '@ton/test-utils';

describe('Company2', () => {
    let blockchain: Blockchain;
    let deployer: SandboxContract<TreasuryContract>;
    let company2: SandboxContract<Company2>;

    beforeEach(async () => {
        blockchain = await Blockchain.create();

        company2 = blockchain.openContract(await Company2.fromInit());

        deployer = await blockchain.treasury('deployer');

        const deployResult = await company2.send(
            deployer.getSender(),
            {
                value: toNano('0.05'),
            },
            null,
        );

        expect(deployResult.transactions).toHaveTransaction({
            from: deployer.address,
            to: company2.address,
            deploy: true,
            success: true,
        });
    });

    it('should deploy', async () => {
        // the check is done inside beforeEach
        // blockchain and company2 are ready to use
    });
});
