/**
 * Generates a static QR code for UDYAM verification with Clykur icon at center.
 * Center uses app/icon.png on a crisp white pad for reliable scanning.
 * Output: public/udyam-verification-qr.png
 * Run: node scripts/generate-udyam-qr.js
 */

const QRCode = require("qrcode");
const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

const UDYAM_VERIFICATION_URL =
  "https://udyamregistration.gov.in/verifyudyambarcode.aspx?verifyudrn=cXBF0XeDBvCFZgbrC1WRSpCzCIRijDesXxYCgheNPLs=";

const QR_SIZE = 512;
const CENTER_SIZE = 21; // Fits inside the 25x25 center alignment white box
const CENTER_PADDING = 2; // 21 + 2*2 = 25px, matching the 3x3 alignment interior
const MARGIN = 2;
const ERROR_CORRECTION = "H";

const PROJECT_ROOT = path.resolve(__dirname, "..");
const ICON_PATH = path.join(PROJECT_ROOT, "app", "icon.png");
const OUTPUT_PATH = path.join(
  PROJECT_ROOT,
  "public",
  "udyam-verification-qr.png",
);

async function getCenterImage(centerSize, compositeSize) {
  if (!fs.existsSync(ICON_PATH)) {
    throw new Error("Icon PNG not found at " + ICON_PATH);
  }
  const { data, info } = await sharp(ICON_PATH)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  for (let i = 0; i < data.length; i += 4) {
    data[i] = 0;
    data[i + 1] = 0;
    data[i + 2] = 0;
  }

  const iconResized = await sharp(data, {
    raw: {
      width: info.width,
      height: info.height,
      channels: 4,
    },
  })
    .trim()
    .resize(centerSize, centerSize, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  const offset = Math.round((compositeSize - centerSize) / 2);
  return sharp({
    create: {
      width: compositeSize,
      height: compositeSize,
      channels: 4,
      background: { r: 255, g: 255, b: 255, alpha: 255 },
    },
  })
    .composite([{ input: iconResized, top: offset, left: offset }])
    .png()
    .toBuffer();
}

async function generate() {
  const centerSize = CENTER_SIZE;
  const padding = CENTER_PADDING;
  const compositeSize = centerSize + padding * 2;

  const dataUrl = await QRCode.toDataURL(UDYAM_VERIFICATION_URL, {
    errorCorrectionLevel: ERROR_CORRECTION,
    margin: MARGIN,
    width: QR_SIZE,
    color: { dark: "#0A0A0A", light: "#FFFFFF" },
  });

  const qrBuffer = Buffer.from(
    dataUrl.replace(/^data:image\/\w+;base64,/, ""),
    "base64",
  );
  const centerBuffer = await getCenterImage(centerSize, compositeSize);

  await sharp(qrBuffer)
    .composite([
      {
        input: centerBuffer,
        top: Math.round((QR_SIZE - compositeSize) / 2),
        left: Math.round((QR_SIZE - compositeSize) / 2),
      },
    ])
    .png()
    .toFile(OUTPUT_PATH);
}

generate()
  .then(() => console.log("UDYAM verification QR saved to", OUTPUT_PATH))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
