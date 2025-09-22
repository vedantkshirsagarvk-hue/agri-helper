
export type MarketData = {
  crop: string;
  prices: {
    mandi: string;
    price: number;
  }[];
  trend: {
    month: string;
    price: number;
  }[];
};
