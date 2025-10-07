import { toNano } from '@ton/core';
import { Company } from '../build/Company/Company_Company';
import { NetworkProvider } from '@ton/blueprint';

export async function run(provider: NetworkProvider) {
    const company = provider.open(await Company.fromInit());

    await company.send(
        provider.sender(),
        {
            value: toNano('0.05'),
        },
        null,
    );

    await provider.waitForDeploy(company.address);

    // run methods on `company`
}
