// ONE place to rename the app or point it at a sync server.
window.APP_CONFIG = {
  APP_NAME: "Stock Count",          // change this one line to rename everywhere in the UI
  APP_SHORT: "SC",                  // letters shown in the round logo
  // Sync endpoint (Google Apps Script web app URL, see apps-script/Code.gs). Empty = share/copy only.
  SYNC_URL: "",
  // Optional: published-to-web CSV of the item list (name, barcode, price, stock).
  CATALOG_URL: "",
  // Optional shared passphrase sent with every sync so strangers can't post counts.
  SYNC_KEY: ""
};
