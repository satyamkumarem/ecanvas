const express = require('express');
const app = express();
const ecanvas = require('./backend/@ECanvas/script.js');

app.use(express.urlencoded({ extended: true }));

app.use(express.static('static'));
app.use('/assets', express.static('assets'));

app.get('/', (req, res) => {
  res.send('A boy from class 11th! Contact me at: <a href="https://instagram.com/satyamhideout">@satyamhideout</a>')
});

app.post('/@JayaKishori/Quote', async function(req, res) {
  await ecanvas.jayakishori(req.body.quote);
  res.download('backend/@JayaKishori/quote.png');
});

app.listen(0000, () => { console.log('server started') });