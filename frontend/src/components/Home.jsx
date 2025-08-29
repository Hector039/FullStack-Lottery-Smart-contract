import { Button, notification, Space } from "antd";
import { PageHeader } from "@ant-design/pro-components";
import "./HomeStyles.css";
import { useEffect, useState } from "react";
import apiClient from "../services/axios";

export const Home = () => {
	const [api, contextHolder] = notification.useNotification();
	const openNotificationWithIcon = (type, msg, descr) => {
		api[type]({
			message: msg,
			description: descr,
		});
	};

	const [entranceFee, setEntranceFee] = useState(0);
	const [lotteryState, setLotteryState] = useState("No Data");
	const [txHash, setTxHash] = useState("");
	const [lotteryAddress, setLotteryAddress] = useState("");
	const [recentWinner, setRecentWinner] = useState("");

	useEffect(() => {
		getEntranceFee();
		getLotteryState();
		getLotteryAddress();
		getRecentWinner();
	}, []);

	async function getLotteryAddress() {
		await apiClient
			.get("/getlotteryaddress")
			.then((response) => {
				setLotteryAddress(response.data);
			})
			.catch((error) => {
				console.log(error);
				openNotificationWithIcon("error", error.response.data.error);
			});
	}

	async function getEntranceFee() {
		await apiClient
			.get("/checkentrancefee")
			.then((response) => {
				setEntranceFee(response.data);
			})
			.catch((error) => {
				console.log(error);
				openNotificationWithIcon("error", error.response.data.error);
			});
	}

	async function getLotteryState() {
		await apiClient
			.get("/checklotterystatus")
			.then((response) => {
				setLotteryState(response.data);
			})
			.catch((error) => {
				console.log(error);
				openNotificationWithIcon("error", error.response.data.error);
			});
	}

	async function startLottery() {
		await apiClient
			.get("/startlottery")
			.then((response) => {
				getLotteryState();
				openNotificationWithIcon(
					"success",
					"Lottery has been started!",
					"Now you can enter the lottery!"
				);
			})
			.catch((error) => {
				console.log(error);
				openNotificationWithIcon("error", error.response.data.error);
			});
	}

	async function endLottery() {
		await apiClient
			.get("/endlottery")
			.then((response) => {
				getLotteryState();
				openNotificationWithIcon(
					"success",
					"Lottery has ended!.",
					"Please wait a few minutes and refresh the page."
				);
			})
			.catch((error) => {
				console.log(error);
				openNotificationWithIcon("error", error.response.data.error);
			});
	}

	async function enterLottery() {
		await apiClient
			.post("/enter")
			.then((response) => {
				setTxHash(response.data.txHash);
				openNotificationWithIcon(
					"success",
					"You have entered the lottery!",
					"Remember to fund lottery with LINK before end the lottery."
				);
			})
			.catch((error) => {
				console.log(error);
				openNotificationWithIcon("error", error.response.data.error);
			});
	}

	async function getRecentWinner() {
		await apiClient
			.get("/recentwinner")
			.then((response) => {
				setRecentWinner(response.data);
			})
			.catch((error) => {
				console.log(error);
				openNotificationWithIcon("error", error.response.data.error);
			});
	}

	return (
		<div>
			{contextHolder}
			<div className="header-page">
				<PageHeader className="site-page-header" title="Smart Contract Lottery" />
				<p>
					Remember to fun with LINK token to Lottery contract before end the Lottery:{" "}
					{lotteryAddress}
				</p>
			</div>

			<div className="hero-body">
				<div className="box-panel">
					<h2>Admin Panel</h2>
					<p>Lottery controls</p>
					<div className="action-buttons">
						<Button type="primary" onClick={startLottery}>
							Start Lottery
						</Button>
						<Button type="primary" onClick={endLottery}>
							End Lottery
						</Button>
					</div>
					<p>The Lottery State is {lotteryState}</p>
				</div>

				<div className="box-panel">
					<div className="user-box">
						<h2>User Panel</h2>
						<p>The entrance fee is {entranceFee} ETH!</p>
						<Button type="primary" onClick={enterLottery}>
							Enter to Lottery
						</Button>
					</div>

					<div className="p-box">{txHash && <p>The Tx hash is: {txHash}</p>}</div>
				</div>
			</div>
			{recentWinner != 0 && <h1>And the winner is: {recentWinner}</h1>}
		</div>
	);
};
