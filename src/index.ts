import express from "express";
import app, { initializeStore } from "./application";

const vercelApp = express();
let storeReady: Promise<void> | undefined;

function initializeStoreOnce(): Promise<void> {
  if (!storeReady) {
    storeReady = initializeStore().catch(error => {
      storeReady = undefined;
      throw error;
    });
  }
  return storeReady;
}

vercelApp.use((_req, _res, next) => {
  void initializeStoreOnce().then(() => next(), next);
});
vercelApp.use(app);

export default vercelApp;
