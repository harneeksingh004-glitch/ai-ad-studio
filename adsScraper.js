const axios = require("axios");
const cheerio = require("cheerio");

async function scrapeAds(query) {

const url = `https://www.youtube.com/results?search_query=${query}+ad`;

const { data } = await axios.get(url);

const $ = cheerio.load(data);

let ads = [];

$("a#video-title").each((i, el) => {

if (i < 10) {

ads.push({
title: $(el).text().trim(),
link: "https://youtube.com" + $(el).attr("href")
});

}

});

return ads;

}

module.exports = scrapeAds;