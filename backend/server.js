import Moralis from "moralis";

import express from "express";
import cors from "cors";

import { EvmChain } from "@moralisweb3/common-evm-utils";
import dotenv from "dotenv";
dotenv.config();

import abi from "./chainInfo/deployments/11155111/0x13b4009D5414A9c257054d0a401D116562931401.json" with { type: 'json' };
import contractAddress from "./chainInfo/deployments/map.json" with { type: 'json' };

const lotteryAddress = contractAddress[11155111].Lottery[0]

const app = express();
const port = 4000;

import { ethers } from "ethers";

const provider = new ethers.JsonRpcProvider(process.env.INFURA_SEPOLIA_NETWORK);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

const contract = new ethers.Contract(
	lotteryAddress,
	abi.abi,
	wallet
);

const lotteryStatus = ["CLOSED", "OPEN", "CALCULATING_WINNER"]

// allow access to React app domain
app.use(
	cors({
		origin: "http://localhost:3000",
		credentials: true,
	})
);

const MORALIS_API_KEY = process.env.REACT_APP_MORALIS_TOKEN_API;
const address = process.env.REACT_APP_ADDRESS_WALLET;

app.get("/getlotteryaddress", (req, res) => {
	try {
		res.status(200).json(lotteryAddress);
	} catch (error) {
		console.error(error);
		res.status(500).json({ error: error.message });
	}
});

app.get("/balances", async (req, res) => {
	try {
		// Promise.all() for receiving data async from two endpoints
		const [nativeBalance, tokenBalances] = await Promise.all([
			Moralis.EvmApi.balance.getNativeBalance({
				chain: EvmChain.SEPOLIA,
				address,
			}),
			Moralis.EvmApi.token.getWalletTokenBalances({
				chain: EvmChain.SEPOLIA,
				address,
			}),
		]);
		console.log("BALANCES:", nativeBalance, tokenBalances);

		res.status(200).json({
			// formatting the output
			address,
			nativeBalance: nativeBalance.result.balance.ether,
			tokenBalances: tokenBalances.result.map((token) => token.display()),
		});
	} catch (error) {
		// Handle errors
		console.error(error);
		res.status(500);
		res.json({ error: error.message });
	}
});

const runFunction = async (functionName) => {
	const response = await Moralis.EvmApi.utils.runContractFunction({
		chain: EvmChain.SEPOLIA,
		address: lotteryAddress,
		functionName: functionName,
		abi: abi.abi,
		params: {}, // si tu función tuviera argumentos, los pasás acá
		});
	console.log(functionName, ":", response.raw);
	
	return response.raw
}

app.get("/recentwinner", async (req, res) => {
	try {
		const response = await runFunction("getRecentWinner")
		if (response == "0x0000000000000000000000000000000000000000"){
			return res.status(200).json(0);
		}
		res.status(200).json(response);
	} catch (error) {
		console.error(error);
		res.status(500).json({ error: error.message });
	}
});

app.get("/startlottery", async (req, res) => {
	try {
		const tx = await contract.startLottery();
		await tx.wait(); // espera confirmación
		
		res.status(200).json({ message: "Lottery started!" });
	} catch (error) {
		console.error(error);
		res.status(500).json({ error: error.message });
	}
});

app.get("/checklotterystatus", async (req, res) => {
	try {
		const response = await runFunction("getLotteryState")
		res.status(200).json(lotteryStatus[response]);
	} catch (error) {
		console.error(error);
		res.status(500).json({ error: error.message });
	}
});

app.post("/enter", async (req, res) => {
	try {
		const response = await runFunction("getEntranceFee")
		const fee = (response / 10 ** 18) + 0.01
		const tx = await contract.enter({
		value: ethers.parseEther( fee.toString() ), // si tu función es payable
		});
		await tx.wait(); // espera confirmación

		res.json({ txHash: tx.hash });
	} catch (error) {
		console.error(error);
		res.status(500).json({ error: error.message });
	}
});

app.get("/checkentrancefee", async (req, res) => {
	try {
		const response = await runFunction("getEntranceFee")
		res.status(200).json(response / 10 ** 18);
	} catch (error) {
		console.error(error);
		res.status(500).json({ error: error.message });
	}
});

app.get("/endlottery", async (req, res) => {
	try {
		const tx = await contract.endLottery({gasLimit: 300000});
		await tx.wait(); // espera confirmación
		res.status(200).json("Ending Lottery, please wait a few minutes and refresh de page.");
	} catch (error) {
		console.error(error);
		res.status(500).json({ error: error.message });
	}
});

const startServer = async () => {
	await Moralis.start({
		apiKey: MORALIS_API_KEY,
	});

	app.listen(port, () => {
		console.log(`Example app listening on port ${port}`);
	});
};

startServer();
