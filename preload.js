const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('electron', {
  // Add any API you want to expose here
});
