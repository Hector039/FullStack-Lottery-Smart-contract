from brownie import network
from scripts.tools import getAccount, getContract, LOCAL_BLOCKCHAIN_ENVIRONMENTS, fundWithLink
from scripts.deployLottery import deployLottery
import pytest

def testCanPickWinnerCorrectly():
    # Arrange
    if network.show_active() not in LOCAL_BLOCKCHAIN_ENVIRONMENTS:
        pytest.skip()
    lottery = deployLottery()
    account = getAccount()
    lottery.startLottery({"from": account})
    lottery.enter({"from": account, "value": lottery.getEntranceFee()})
    lottery.enter({"from": getAccount(index=1), "value": lottery.getEntranceFee()})
    lottery.enter({"from": getAccount(index=2), "value": lottery.getEntranceFee()})
    fundWithLink(lottery)

    startingBalanceOfAccount = account.balance()
    balanceOfLottery = lottery.balance()

    tx = lottery.endLottery({"from": account})
    print(tx.events)
    requestId = tx.events["RequestRandomness"]["requestId"]

    STATIC_NUMBER = 777
    getContract("vrf_coordinator").callBackWithRandomness(requestId, STATIC_NUMBER, lottery.address, {"from": account})
    # 777 % 3 = 0 el ganador es el player 0 es decir la cuenta número 0 en el array de players 

    assert lottery.recentWinner() == account
    assert lottery.balance() == 0
    assert account.balance() == startingBalanceOfAccount + balanceOfLottery