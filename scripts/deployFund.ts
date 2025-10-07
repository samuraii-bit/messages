import { toNano } from '@ton/core';
import { Fund } from '../build/Fund/Fund_Fund';
import { NetworkProvider } from '@ton/blueprint';

export async function run(provider: NetworkProvider) {
    const fund = provider.open(await Fund.fromInit());

    await fund.send(
        provider.sender(),
        {
            value: toNano('0.05'),
        },
        null,
    );

    await provider.waitForDeploy(fund.address);

    // run methods on `fund`
}
