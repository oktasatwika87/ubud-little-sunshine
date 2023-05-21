const markdownIt = require("markdown-it");

module.exports = config => {
    config.addPassthroughCopy("src/assets");
    //config.addPassthroughCopy("src/admin");
    const md = new markdownIt({
        html: true,
    });
    config.addFilter("markdown", (content) => {
        return md.render(content);
    });
    return {
        markdownTemplateEngine: 'njk',
        dataTemplateEngine: 'njk',
        htmlTemplateEngine: 'njk',
        dir: {
            input: 'src',
            output: 'dist'
        }
    };
};