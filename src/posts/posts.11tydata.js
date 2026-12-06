module.exports = {
  layout: "post.njk",
  ogType: "article",
  eleventyComputed: {
    // Draft posts render nowhere: no permalink, so no public URL, no listing.
    permalink: (data) => (data.draft ? false : `/blog/${data.page.fileSlug}/`),
    description: (data) => data.summary,
    structuredData: (data) =>
      JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: data.title,
        description: data.summary,
        datePublished: data.page.date.toISOString(),
        dateModified: data.page.date.toISOString(),
        author: {
          "@type": "Person",
          name: data.site.founder,
        },
        publisher: {
          "@type": "Organization",
          name: data.site.name,
          url: data.site.url,
        },
        mainEntityOfPage: data.site.url + data.page.url,
      }),
  },
};
