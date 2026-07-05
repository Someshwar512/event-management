const QRCode = require('qrcode');

// Generates a base64 data URL QR code encoding the ticket info
const generateQRCode = async (payload) => {
  const data = JSON.stringify(payload);
  const qrCodeDataUrl = await QRCode.toDataURL(data);
  return qrCodeDataUrl;
};

module.exports = generateQRCode;
