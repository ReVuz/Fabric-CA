
# Hyperledger Fabric – User Registration &amp; Authentication


Implemented a simple registration and authentication flow for users in a Hyperledger Fabric network
using the Fabric CA (Certificate Authority).

## Screenshots

### User Enrollment

![User Enrollment](https://github.com/ReVuz/Fabric-CA/blob/main/screenshots/Screenshot%20from%202025-12-05%2023-45-02.png)

### User Registration

![User Registration](https://github.com/ReVuz/Fabric-CA/blob/main/screenshots/Screenshot%20from%202025-12-05%2023-44-43.png)

### Authentication


![Authentication](https://github.com/ReVuz/Fabric-CA/blob/main/screenshots/Screenshot%20from%202025-12-05%2023-37-13.png)


## Run Locally

Install Hyperledger Fabric Samples & Binaries

```bash
   mkdir fabric-network
   cd fabric-network

   curl -sSL https://bit.ly/2ysbOFE | bash -s -- 2.5.14 1.5.15

```

Add Fabric Binaries to PATH

```bash
  export PATH=$PATH:$HOME/fabric-network/fabric-samples/bin

```

Start the Fabric Test Network

```bash
  cd ~/fabric-network/fabric-samples/test-network

  ./network.sh down
  ./network.sh up createChannel -ca -c mychannel -s couchdb

```

Setup CA Client Environment

```bash
  mkdir -p ~/fabric-network/ca-playground/org1
  cd ~/fabric-network/ca-playground/org1

  export FABRIC_CA_CLIENT_HOME=$PWD
  export CA_URL=https://localhost:7054
  export CA_NAME=ca-org1
  export CA_TLS_CERTFILE=~/fabric-network/fabric-samples/test-network/organizations/fabric-ca/org1/ca-cert.pem

```
Enroll CA Admin

```bash
  fabric-ca-client enroll \
  -u https://admin:adminpw@localhost:7054 \
  --caname ca-org1 \
  --tls.certfiles $CA_TLS_CERTFILE

```

Register User

```bash
  fabric-ca-client register \
  --caname $CA_NAME \
  --id.name ReVuZ \
  --id.secret user1pw \
  --id.type client \
  --tls.certfiles $CA_TLS_CERTFILE

```
Enroll User

```bash
  fabric-ca-client enroll \
  -u https://ReVuZ:user1pw@localhost:7054 \
  --caname $CA_NAME \
  --tls.certfiles $CA_TLS_CERTFILE

```

## Authentication

Install Dependencies

```bash
  cd ~/fabric-network/app-node
  npm install

```
Run the app using

```bash
  node app.js
```
