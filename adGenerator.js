function generateAd(product, audience, platform, insights) {

return {

hook: `Most ${audience} are making a mistake with ${product}. Here's why.`,

script: `
0-3 sec: Bold hook calling out common mistake
3-8 sec: Show the problem users face
8-15 sec: Demonstrate the product solving the problem
15-20 sec: Show testimonial or social proof
20-25 sec: Clear call to action
`,

cta: "Shop now before the offer ends",

insight: insights.insight

};

}

module.exports = generateAd;