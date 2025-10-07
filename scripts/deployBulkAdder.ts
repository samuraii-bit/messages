import { toNano } from '@ton/core';
import { BulkAdder } from '../build/BulkAdder/BulkAdder_BulkAdder';
import { NetworkProvider } from '@ton/blueprint';

export async function run(provider: NetworkProvider) {
    const bulkAdder = provider.open(await BulkAdder.fromInit());

    await bulkAdder.send(
        provider.sender(),
        {
            value: toNano('0.05'),
        },
        null,
    );

    await provider.waitForDeploy(bulkAdder.address);

    // run methods on `bulkAdder`
}
