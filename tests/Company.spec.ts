import { Blockchain, SandboxContract, TreasuryContract } from '@ton/sandbox';
import { toNano } from '@ton/core';
import { Company } from '../build/Company/Company_Company';
import { Company2 } from '../build/Company2/Company2_Company2';
import {Fund} from "../build/Fund/Fund_Fund";
import '@ton/test-utils';

describe('Company', () => {
    let blockchain: Blockchain;
    let deployer: SandboxContract<TreasuryContract>;
    let company: SandboxContract<Company>;
    let company2: SandboxContract<Company2>;
    let fund: SandboxContract<Fund>;

    beforeEach(async () => {
        blockchain = await Blockchain.create();

        company = blockchain.openContract(await Company.fromInit());
        company2 = blockchain.openContract(await Company2.fromInit());
        fund = blockchain.openContract(await Fund.fromInit());

        deployer = await blockchain.treasury('deployer');

        const company2DeployResult = await company2.send(
            deployer.getSender(),
            {
                value: toNano('0.05'),
            },
            null
        );

        expect(company2DeployResult.transactions).toHaveTransaction({
            from: deployer.address,
            to: company2.address,
            deploy: true,
            success: true,
        });
        
        const companyDeployResult = await company.send(
            deployer.getSender(),
            {
                value: toNano('0.05'),
            },
            null
        );

        expect(companyDeployResult.transactions).toHaveTransaction({
            from: deployer.address,
            to: company.address,
            deploy: true,
            success: true,
        });

        const fundDeployResult = await fund.send(
            deployer.getSender(),
            {
                value: toNano('0.05'),
            },
            null
        );

        expect(fundDeployResult.transactions).toHaveTransaction({
            from: deployer.address,
            to: fund.address,
            deploy: true,
            success: true,
        });
    });

    it('should deploy', async () => {
        // the check is done inside beforeEach
        // blockchain and company are ready to use
    });

    it("should withdraw", async () => {
        const fundBalanceBefore = await fund.getBalance();
        const companyBalanceBefore = await company.getBalance();
        expect(fundBalanceBefore).toEqual(10n);
        expect(companyBalanceBefore).toEqual(0n)


        const res = await fund.send(
            deployer.getSender(),
            {
                value: toNano("0.2")
            },
            {
                $$type: "Withdraw",
                amount: 10n,
                target: company.address
            }
        )

        const fundBalanceAfter = await fund.getBalance();
        const companyBalanceAfter = await company.getBalance();

        expect(fundBalanceAfter).toEqual(0n);
        expect(companyBalanceAfter).toEqual(10n);
    })

    it("should bounce successfuly", async () => {
        const fundBalanceBefore = await fund.getBalance();
        const company2BalanceBefore = await company2.getBalance();
        expect(fundBalanceBefore).toEqual(10n);
        expect(company2BalanceBefore).toEqual(0n)


        const res = await fund.send(
            deployer.getSender(),
            {
                value: toNano("0.2")
            },
            {
                $$type: "Withdraw",
                amount: 10n,
                target: company2.address
            }
        )

        const fundBalanceAfter = await fund.getBalance();
        const company2BalanceAfter = await company2.getBalance();

        expect(fundBalanceAfter).toEqual(10n);
        expect(company2BalanceAfter).toEqual(0n);
    })
});
