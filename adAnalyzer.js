function analyzeAds(ads) {

let hooks = [];

ads.forEach(ad => {

const title = ad.title.toLowerCase();

if (title.includes("before") || title.includes("after")) {
hooks.push("Transformation Hook");
}

else if (title.includes("why") || title.includes("stop")) {
hooks.push("Curiosity Hook");
}

else if (title.includes("how")) {
hooks.push("Educational Hook");
}

else {
hooks.push("Problem-Solution Hook");
}

});

return {
topHooks: [...new Set(hooks)],
insight:
"D2C ads often use curiosity hooks, problem-solution storytelling, and transformation narratives to capture attention in the first 3 seconds."
};

}

module.exports = analyzeAds;