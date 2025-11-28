const Canvas = require('canvas');
const fs = require('fs');
const ecanvas = require('../@ECanvas/script.js');

const settings = {
  txtarea: {
    x: 640,
    y: 0,
    width: 1024,
    height: 1280
  },
  font: 'AdobeDevanagari-Regular',
  lineHeight: 1,
  minFontSize: 50,
  maxFontSize: 50
};

module.exports = async function (quote) {
  Canvas.registerFont('./backend/@JayaKishori/font.otf', { family: "AdobeDevanagari-Regular" })
  const canvas = Canvas.createCanvas(1280, 1280);
  const context = canvas.getContext('2d');

  const bgimage = await Canvas.loadImage("./backend/@JayaKishori/background.jpg");
  context.drawImage(bgimage, 0, 0, 1280, 1280);
  
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillStyle = '#000';

  await ecanvas.writter(context, quote, settings);

  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync("./backend/@JayaKishori/quote.png", buffer);
};