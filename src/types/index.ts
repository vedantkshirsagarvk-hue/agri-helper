export type WeatherData = {
  city: string;
  temperature: number;
  condition: string;
  icon: React.ComponentType<{ className?: string }>;
  forecast: {
    time: string;
    temperature: number;
    icon: React.ComponentType<{ className?: string }>;
  }[];
};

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
