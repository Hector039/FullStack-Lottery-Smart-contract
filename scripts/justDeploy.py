from brownie import Lottery, config, network
from scripts.tools import getAccount

callbackGasLimit = 1000000
requestConfirmations = 3
numWords = 1

def deployLottery():
    account = getAccount()
    print("Active nettwork:", network.show_active())
    Lottery.deploy( 
        config["networks"][network.show_active()]["eth_usd_price_feed"],
        config["networks"][network.show_active()]["wrapper_address"],
        callbackGasLimit, # callbackGasLimit
        requestConfirmations, # requestConfirmations
        numWords, # numWords
        config["networks"][network.show_active()]["link_token"],
        {"from": account},
        publish_source = config["networks"][network.show_active()].get("verify", False)
        )
    print("Lottery Deployed!")
    #return lottery

def main():
    deployLottery()