module.exports = {
  layout: "post.njk",
  eleventyComputed: {
    // Draft posts render nowhere: no permalink, so no public URL, no listing.
    permalink: (data) => (data.draft ? false : `/blog/${data.page.fileSlug}/`),
    description: (data) => data.summary,
  },
};
