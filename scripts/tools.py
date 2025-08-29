from brownie import (accounts, network, config, Contract, MockV3Aggregator, LinkToken, interface)

import os, shutil, yaml, json

FORKED_LOCAL_ENVIRONMENTS = ["mainnet-fork", "mainnet-fork-dev"]
LOCAL_BLOCKCHAIN_ENVIRONMENTS = ["development", "ganache-local"]

def getAccount(index=None, id=None):
    if index:
        return accounts[index]
    if id:
        return accounts.load(id)
    if (network.show_active() in LOCAL_BLOCKCHAIN_ENVIRONMENTS or network.show_active() in FORKED_LOCAL_ENVIRONMENTS):
        return accounts[0]
    return accounts.add(config["wallets"]["from_key"])

contract_to_mock = {
    "eth_usd_price_feed": MockV3Aggregator,
    "vrf_coordinator": "",
    "link_token": LinkToken
}

def getContract(contract_name):
    contract_type = contract_to_mock[contract_name]
    if network.show_active() in LOCAL_BLOCKCHAIN_ENVIRONMENTS:
        if len(contract_type) <= 0:
            # MockV3Aggregator.length
            deployMocks()
        contract = contract_type[-1]
        # MockV3Aggregator[-1]
    else:
        contract_address = config["networks"][network.show_active()][contract_name]
        # address
        # ABI
        contract = Contract.from_abi(contract_type._name, contract_address, contract_type.abi)
        # MockV3Aggregator.abi
    return contract


DECIMALS = 8
INITIAL_VALUE = 200000000000
BASEFEE = 100000000000000000
GASPRICE = 1000000000
WEIPERUNITLINK = 4900000000000000


def deployMocks(decimals=DECIMALS, initial_value=INITIAL_VALUE, baseFee=BASEFEE, gasPrice=GASPRICE, weiPerUnitLink= WEIPERUNITLINK):
    account = getAccount()
    #MockV3Aggregator.deploy(decimals, initial_value, {"from": account})
    #MockLinkToken.deploy({"from": account})
    # VRFCoordinatorV2_5Mock recibe: baseFee, gasPrice, weiPerUnitLink (LINK/ETH price a wei)
    #VRFCoordinatorMock.deploy(baseFee, gasPrice, {"from": account})
    print("Deployed!")

def fundWithLink(contractAddress, amount=300000000000000000):
    account = accounts.add(config["wallets"]["from_key"])
    linkToken = getContract("link_token")
    print("Link token:", linkToken)
    tx = linkToken.transfer(contractAddress, amount, {"from": account})
    #linkTokenInterface = interface.LinkTokenInterface(linkToken)
    #tx = linkTokenInterface.transfer(contractAddress, amount, {"from": account})
    tx.wait(1)
    print("Contract funded!")
    return tx

def updateFrontEnd():
    #Send the build folder to de frontend
    copyFoldersToFrontend("./build", "./frontend/src/chainInfo")
    #Send bronwnie-config to de frontend
    with open("./brownie-config.yaml", "r") as brownieConfig:
        configDict = yaml.load(brownieConfig, Loader=yaml.FullLoader)
        with open("./frontend/src/brownie-config.json", "w") as frontBrownieConfig:
            json.dump(configDict, frontBrownieConfig)

def copyFoldersToFrontend(src, dest):
    if os.path.exists(dest):
        shutil.rmtree(dest)
    shutil.copytree(src, dest)