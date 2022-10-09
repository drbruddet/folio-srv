// ?DOC: https://github.com/miscavage/CoinGecko-API
import CoinGecko from 'coingecko-api';
import Logger from '../../config/winston';

const CoinGeckoClient = new CoinGecko();

export const getCoins = () => {
	try {
		let data = await CoinGeckoClient.coins.all();
		console.log(data);
	} catch (err) {
		Logger.error(`Could not get Coins from coingecko: ${err}`);
		throw err;
	}
};

export const getCoinsList = () => {
	try {
		let data = await CoinGeckoClient.coins.list();
		console.log(data);
	} catch (err) {
		Logger.error(`Could not get Coins from coingecko: ${err}`);
		throw err;
	}
};

export const getCoinInfos = (coingecko_id) => {
	try {
		let data = await CoinGeckoClient.coins.fetch(coingecko_id, {
			community_data: false,
			developer_data: false,
			localization: false,
			sparkline: false,
			market_data: false,
			tickers: false,
		});
		console.log(data);
	} catch (err) {
		Logger.error(`Could not get Coin Infos for '${coingecko_id}' from coingecko: ${err}`);
		throw err;
	}
};

export const isUpdatedCoin = (coingecko_id) => {
	try {
		let data = await CoinGeckoClient.coins.fetchStatusUpdates(coingecko_id);
		console.log(data);
	} catch (err) {
		Logger.error(`Could not get Coin Infos for '${coingecko_id}' from coingecko: ${err}`);
		throw err;
	}
};

export const getContractInfo = (contractAddress, chain) => {
	try {
		let data = await CoinGeckoClient.coins.fetchCoinContractInfo(contractAddress, chain);
		console.log(data);
	} catch (err) {
		Logger.error(`Could not get Contract Infos ${contractAddress} for chain ${chain} from coingecko: ${err}`);
		throw err;
	}
};

export const getCoinHistory = (coingecko_id, date) => {
	try {
		let data = await CoinGeckoClient.coins.fetchHistory(coingecko_id, {
  			date: date, //'30-12-2017'
		});
		console.log(data);
	} catch (err) {
		Logger.error(`Could not get Coin History at date '${date}' for coin '${coingecko_id}' from coingecko: ${err}`);
		throw err;
	}
};

export const getExchanges = () => {
try {
		let data = await CoinGeckoClient.exchanges.all();
		console.log(data);
	} catch (err) {
		Logger.error(`Could not get Exchanges from coingecko: ${err}`);
		throw err;
	}
};

export const fetchTickersFromExchange = (coingecko_id, coin_ids) => {
	let params = {};
	if (coin_ids.length > 0) {
		params = { coin_ids: coin_ids },
	}
	try {
		let data = await CoinGeckoClient.exchanges.fetchTickers(coingecko_id, params);
		console.log(data);
	} catch (err) {
		Logger.error(`Could not get Exchanges from coingecko: ${err}`);
		throw err;
	}
};

export const isUpdatedExchange = (coingecko_id) => {
	try {
		let data = await CoinGeckoClient.exchanges.fetchStatusUpdates(coingecko_id);
		console.log(data);
	} catch (err) {
		Logger.error(`Could not get Exchanges Updates from coingecko: ${err}`);
		throw err;
	}
};

export const getAllStatusUpdates = () => {
	try {
		let data = await CoinGeckoClient.statusUpdates.all();
		console.log(data);
	} catch (err) {
		Logger.error(`Could not get Status Updated from coingecko: ${err}`);
		throw err;
	}
};

export const getPrices = (coin_ids, currency_ids) => {
	try {
		let data = await CoinGeckoClient.simple.price({
    		ids: coin_ids, // ['bitcoin', 'ethereum'],
    		vs_currencies: currency_ids,// ['eur', 'usd'],
		});
		console.log(data);
	} catch (err) {
		Logger.error(`Could not get Prices from coingecko: ${err}`);
		throw err;
	}
};

export const getContractPrice = (contractAddresses, currency_ids) => {
	try {
		let data = await CoinGeckoClient.simple.fetchTokenPrice({
    		contract_addresses: contractAddresses, // ['0xe41d2489571d322189246dafa5ebde1f4699f498', '....'],
    		vs_currencies: currency_ids,// ['eur', 'usd'],
		});
		console.log(data);
	} catch (err) {
		Logger.error(`Could not get Prices from coingecko: ${err}`);
		throw err;
	}
};

const CoinGeckoApi = {
	getCoins,getCoinHistory,getCoinInfos,getAllStatusUpdates,getCoinsList,getContractInfo,getContractPrice,getExchanges,getPrices,isUpdatedCoin,isUpdatedExchange
};

export default CoinGeckoApi;