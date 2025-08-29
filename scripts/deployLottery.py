from brownie import Lottery, config, network
from scripts.tools import getAccount, getContract, fundWithLink
import time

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

def startLottery():
    account = getAccount()
    lottery = Lottery[-1]
    startingTX = lottery.startLottery({"from": account})
    startingTX.wait(1)
    print("Lottery started!")

def enterLottery():
    account = getAccount()
    lottery = Lottery[-1]
    enterValue = lottery.getEntranceFee() + 100000000
    tx = lottery.enter({"from": account, "value": enterValue})
    tx.wait(1)
    print("You have enter the lottery!")

def fundLottery():
    fundWithLink(Lottery[-1])

def endLottery():
    account = getAccount()
    lottery = Lottery[-1]
    print("Lottery address:", Lottery[-1])    
    lottery.endLottery({"from": account, "gas_limit": 2_000_000})
    print(f"Lottery is ended, the new winner is: {lottery.recentWinner()}!!")

def checkWinner():
    lottery = Lottery[-1]
    winner = lottery.recentWinner()
    print("The winner is:", winner)


def main():
    #deployLottery()
    #startLottery()
    #enterLottery()
    #fundLottery()
    #endLottery()
    checkWinner()