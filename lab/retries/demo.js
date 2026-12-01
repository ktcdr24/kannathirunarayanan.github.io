const form = document.querySelector("#retry-form");
const results = document.querySelector("#results");
const failure = document.querySelector("#failure");
const retryLimit = document.querySelector("#retry-limit");
const failureValue = document.querySelector("#failure-value");
const retryValue = document.querySelector("#retry-value");
const baselineSuccess = document.querySelector("#baseline-success");
const retrySuccess = document.querySelector("#retry-success");
const retryAttempts = document.querySelector("#retry-attempts");
const format = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
const originalRequests = 1000;

function updateResults() {
  const failureChance = Number(failure.value) / 100;
  const retries = Number(retryLimit.value);
  let attempts = originalRequests;

  for (let retry = 1; retry <= retries; retry += 1) {
    attempts += originalRequests * failureChance ** retry;
  }

  const successes = originalRequests * (1 - failureChance ** (retries + 1));
  failureValue.value = `${failure.value}%`;
  retryValue.value = retryLimit.value;
  baselineSuccess.textContent = format.format(originalRequests * (1 - failureChance));
  retrySuccess.textContent = format.format(successes);
  retryAttempts.textContent = format.format(attempts);
}

form.addEventListener("input", updateResults);
updateResults();
form.hidden = false;
results.hidden = false;
