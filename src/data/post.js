export const posts = [
    {
      slug: "hello-world",
      title: "Hello World",
      coverUrl: "https://picsum.photos/seed/hello/960/480",
      excerpt: "A tiny hello-world post rendered as a static card.",
      content: `Welcome to the static blog. This post is hard-coded in src/data/posts.js.
  Use this pattern to ship a static site quickly.`
    },
    {
      slug: "react-router-basics",
      title: "React Router Basics",
      coverUrl: "https://picsum.photos/seed/router/960/480",
      excerpt: "Quick look at routes, params, and links.",
      content: `We use <Routes>, <Route>, and <Link> for navigation.
  Each post is selected by its 'slug' URL param.`
    },
    {
      slug: "adsense-in-react",
      title: "Adding Google AdSense in React",
      coverUrl: "https://picsum.photos/seed/ads/960/480",
      excerpt: "Where to put the script and how to render a unit.",
      content: `The AdSense script lives in index.html.
  Each ad unit is an <ins> with data-ad-client and data-ad-slot.`
    }
  ];
  