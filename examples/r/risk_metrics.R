library(httr2)

api_key <- Sys.getenv("PERSPICIUM_API_KEY")
if (api_key == "") {
  stop("Set PERSPICIUM_API_KEY first")
}

req <- request("https://perspicium.com/api/v0/quant/risk") |>
  req_headers(Authorization = paste("ApiKey", api_key)) |>
  req_url_query(ticker = "NVDA", benchmark = "SPY", period = "5y", window = 60)

resp <- req_perform(req)
payload <- resp_body_json(resp)

if (!isTRUE(payload$success)) {
  stop(paste(payload$error$code, payload$error$message, sep = ": "))
}

print(payload$data$summary)

