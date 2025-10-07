import { toNano } from '@ton/core';
import { Company2 } from '../build/Company2/Company2_Company2';
import { NetworkProvider } from '@ton/blueprint';

export async function run(provider: NetworkProvider) {
    const company2 = provider.open(await Company2.fromInit());

    await company2.send(
        provider.sender(),
        {
            value: toNano('0.05'),
        },
        null,
    );

    await provider.waitForDeploy(company2.address);

    // run methods on `company2`
}
