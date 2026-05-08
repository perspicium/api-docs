from client import PerspiciumClient


client = PerspiciumClient()

data = client.get(
    "/quant/portfolio-optimizer",
    {
        "tickers": ["SPY", "QQQ", "TLT"],
        "objective": "sharpe",
        "period": "5y",
    },
)

for ticker, weight in zip(data["tickers"], data["weights"]):
    print(f"{ticker}: {weight:.2%}")

print(f"Expected return: {data['port_return']:.2%}")
print(f"Volatility: {data['port_vol']:.2%}")
print(f"Sharpe: {data['sharpe']:.2f}")

