// Goal of this file is to inject all necessary device/signer dependency to coin-modules

import { createBridges } from "@ledgerhq/coin-stacks";
import stacksResolver, { signMessage } from "@ledgerhq/coin-stacks/signer/index";
import makeCliTools from "@ledgerhq/coin-xrp/test/cli";
import Transport from "@ledgerhq/hw-transport";
import { Bridge } from "@ledgerhq/types-live";
import BlockstackApp, { ResponseAddress } from "@zondax/ledger-stacks";
import { CreateSigner, createResolver, executeWithSigner } from "../../bridge/setup";
import { Resolver } from "../../hw/getAddress/types";
import { StacksSigner, Transaction } from "./types";
import { getPath, throwIfError } from "./common";
import type { AddressVersion } from "@stacks/transactions";

const createSigner: CreateSigner<StacksSigner> = (transport: Transport) => {
  const stackApp = new BlockstackApp(transport);
  return {
    showAddressAndPubKey: async (
      path: string,
      version: AddressVersion,
    ): Promise<ResponseAddress> => {
      const r = await stackApp.showAddressAndPubKey(getPath(path), version);
      throwIfError(r);

      return r;
    },
    getAddressAndPubKey: async (
      path: string,
      version: AddressVersion,
    ): Promise<ResponseAddress> => {
      const r = await stackApp.getAddressAndPubKey(getPath(path), version);
      throwIfError(r);

      return r;
    },
    sign: async (path: string, message: Buffer): Promise<any> => {
      const r = await stackApp.sign(getPath(path), message);
      throwIfError(r);

      return r;
    },
  };
};

const bridge: Bridge<Transaction> = createBridges(executeWithSigner(createSigner));

const messageSigner = {
  signMessage,
};

const resolver: Resolver = createResolver(createSigner, stacksResolver);

const cliTools = makeCliTools();

export { bridge, cliTools, messageSigner, resolver };
