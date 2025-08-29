from brownie import network
import pytest
from scripts.tools import LOCAL_BLOCKCHAIN_ENVIRONMENTS, getAccount, fundWithLink
from scripts.deployLottery import deployLottery
import time

def testCanPickWinner():
    if network.show_active() in LOCAL_BLOCKCHAIN_ENVIRONMENTS:
        pytest.skip()

    lottery = deployLottery()
    account = getAccount()
    print("Cuenta en uso:", account)
    lottery.startLottery({"from": account})
    lottery.enter({"from": account, "value": lottery.getEntranceFee()})
    lottery.enter({"from": account, "value": lottery.getEntranceFee()})
    fundWithLink(lottery)
    tx = lottery.endLottery({"from": account})
    print(tx.info())
    time.sleep(180)
    assert lottery.balance() == 0
    assert lottery.recentWinner() == account