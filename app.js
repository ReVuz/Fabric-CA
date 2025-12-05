const path = require("path");
const fs = require("fs");
const { Wallets, Gateway } = require("fabric-network");

async function main() {
  try {
    const walletPath = path.join(__dirname, "wallet");
    const wallet = await Wallets.newFileSystemWallet(walletPath);
    console.log(`Wallet path: ${walletPath}`);

    const orgMspId = "Org1MSP";

    const userMspPath = path.resolve(
      "/home/hp/fabric-network/fabric-samples/test-network",
      "organizations",
      "peerOrganizations",
      "org1.example.com",
      "users",
      "User1@org1.example.com",
      "msp"
    );

    const certPath = path.join(userMspPath, "signcerts", "cert.pem");
    const keyDirPath = path.join(userMspPath, "keystore");
    const keyFiles = fs.readdirSync(keyDirPath);
    if (keyFiles.length === 0) {
      throw new Error("No key files found in keystore");
    }
    const keyPath = path.join(keyDirPath, keyFiles[0]);

    const certificate = fs.readFileSync(certPath, "utf8");
    const privateKey = fs.readFileSync(keyPath, "utf8");

    const identityLabel = "ReVuZ";

    const existingIdentity = await wallet.get(identityLabel);
    if (!existingIdentity) {
      const identity = {
        credentials: { certificate, privateKey },
        mspId: orgMspId,
        type: "X.509",
      };
      await wallet.put(identityLabel, identity);
      console.log(`Imported identity "${identityLabel}" into wallet`);
    } else {
      console.log(`Identity "${identityLabel}" already exists in wallet`);
    }

    const ccpPath = path.resolve(
      "/home/hp/fabric-network/fabric-samples/test-network",
      "organizations",
      "peerOrganizations",
      "org1.example.com",
      "connection-org1.json"
    );
    const ccp = JSON.parse(fs.readFileSync(ccpPath, "utf8"));

    const gateway = new Gateway();
    await gateway.connect(ccp, {
      wallet,
      identity: identityLabel,
      discovery: { enabled: true, asLocalhost: true },
    });

    console.log(" Connected to Fabric gateway as", identityLabel);

    const network = await gateway.getNetwork("mychannel");
    const qscc = network.getContract("qscc");

    const resultBytes = await qscc.evaluateTransaction("GetChainInfo", "mychannel");
    console.log(" QSCC GetChainInfo(mychannel) succeeded");
    console.log("Result length:", resultBytes.length);

    gateway.disconnect();
    console.log("Gateway disconnected");
  } catch (err) {
    console.error("Error in app:", err);
    process.exit(1);
  }
}

main();
