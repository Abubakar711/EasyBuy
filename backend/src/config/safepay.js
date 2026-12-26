import Safepay from "@sfpy/node-core";

const sandboxHost = "https://sandbox.api.getsafepay.com";

const requiredEnvironmentValue = (name) => {
  const value = process.env[name];
  if (!value) {
    const error = new Error(`${name} is not configured.`);
    error.statusCode = 503;
    throw error;
  }
  return value;
};

export const getSafepayPublicApiKey = () =>
  requiredEnvironmentValue("SAFEPAY_PUBLIC_KEY");

export const getSafepayWebhookSecret = () =>
  requiredEnvironmentValue("SAFEPAY_WEBHOOK_SECRET");

export const getSafepayClient = () => ({
  client: new Safepay(requiredEnvironmentValue("SAFEPAY_PRIVATE_KEY"), {
    authType: "secret",
    host: sandboxHost,
  }),
  publicApiKey: getSafepayPublicApiKey(),
});
