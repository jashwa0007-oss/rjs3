export interface MarketIndex {
  name: string
  symbol: string
  value: number
  change: number
  changePercent: number
  icon: string
}

export interface Stock {
  id: string
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: string
  marketCap: string
  pe: number
}

export interface ChartPoint {
  time: string
  value: number
}

export const marketIndices: MarketIndex[] = [
  {
    name: 'Nifty 50',
    symbol: 'NIFTY50',
    value: 24512.50,
    change: 285.30,
    changePercent: 1.18,
    icon: '📈',
  },
  {
    name: 'Sensex',
    symbol: 'SENSEX',
    value: 81234.65,
    change: 890.50,
    changePercent: 1.11,
    icon: '📊',
  },
  {
    name: 'BankNifty',
    symbol: 'BANKNIFTY',
    value: 52340.25,
    change: 450.75,
    changePercent: 0.87,
    icon: '🏦',
  },
]

export const topGainers: Stock[] = [
  {
    id: '1',
    symbol: 'RELIANCE',
    name: 'Reliance Industries',
    price: 3245.50,
    change: 125.50,
    changePercent: 4.03,
    volume: '1.2Cr',
    marketCap: '₹15.2L Cr',
    pe: 28.5,
  },
  {
    id: '2',
    symbol: 'TCS',
    name: 'Tata Consultancy Services',
    price: 3834.75,
    change: 98.25,
    changePercent: 2.63,
    volume: '45L',
    marketCap: '₹14.1L Cr',
    pe: 32.1,
  },
  {
    id: '3',
    symbol: 'INFY',
    name: 'Infosys Limited',
    price: 1598.40,
    change: 52.10,
    changePercent: 3.37,
    volume: '1.8Cr',
    marketCap: '₹6.7L Cr',
    pe: 24.8,
  },
  {
    id: '4',
    symbol: 'WIPRO',
    name: 'Wipro Limited',
    price: 412.50,
    change: 18.75,
    changePercent: 4.76,
    volume: '3.2Cr',
    marketCap: '₹1.88L Cr',
    pe: 16.2,
  },
  {
    id: '5',
    symbol: 'HDFC',
    name: 'HDFC Bank Limited',
    price: 1794.30,
    change: 64.50,
    changePercent: 3.73,
    volume: '2.1Cr',
    marketCap: '₹12.9L Cr',
    pe: 18.9,
  },
]

export const topLosers: Stock[] = [
  {
    id: '6',
    symbol: 'MARUTI',
    name: 'Maruti Suzuki India',
    price: 8934.25,
    change: -245.75,
    changePercent: -2.68,
    volume: '32L',
    marketCap: '₹1.22L Cr',
    pe: 12.3,
  },
  {
    id: '7',
    symbol: 'BAJAJFINSV',
    name: 'Bajaj Finserv',
    price: 1634.80,
    change: -58.20,
    changePercent: -3.44,
    volume: '68L',
    marketCap: '₹86234 Cr',
    pe: 14.7,
  },
  {
    id: '8',
    symbol: 'POWERGRID',
    name: 'Power Grid Corporation',
    price: 294.35,
    change: -12.15,
    changePercent: -3.96,
    volume: '4.5Cr',
    marketCap: '₹3.85L Cr',
    pe: 22.5,
  },
  {
    id: '9',
    symbol: 'GAIL',
    name: 'GAIL India Limited',
    price: 146.75,
    change: -8.25,
    changePercent: -5.32,
    volume: '2.8Cr',
    marketCap: '₹82456 Cr',
    pe: 11.2,
  },
  {
    id: '10',
    symbol: 'IOC',
    name: 'Indian Oil Corporation',
    price: 89.45,
    change: -6.55,
    changePercent: -6.82,
    volume: '3.1Cr',
    marketCap: '₹1.25L Cr',
    pe: 6.8,
  },
]

export const generateChartData = (): ChartPoint[] => {
  const data = []
  const baseValue = 24000
  for (let i = 0; i < 24; i++) {
    data.push({
      time: `${i}:00`,
      value: baseValue + Math.sin(i / 4) * 500 + Math.random() * 300,
    })
  }
  return data
}

export const watchlistStocks: Stock[] = [
  topGainers[0],
  topGainers[1],
  topLosers[0],
  {
    id: '11',
    symbol: 'SBIN',
    name: 'State Bank of India',
    price: 725.50,
    change: 18.25,
    changePercent: 2.58,
    volume: '4.2Cr',
    marketCap: '₹5.8L Cr',
    pe: 13.4,
  },
]
