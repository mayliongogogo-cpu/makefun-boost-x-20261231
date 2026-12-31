// Boost make.fun's newest posts on X: four liked quote posts of
// @makefunai's latest posts, each carrying the play code below.
// The same links are mirrored in POSTS.json.

export const playCode = "makefun-plume-slate-pocket";
export const site = "https://make.fun";
export const account = "@makefunai";

export const posts: string[] = [
  "https://x.com/Msypyhp/status/2138527203197633005",
  "https://x.com/Msypyhp/status/2138527950840709423",
  "https://x.com/Msypyhp/status/2138528556342992935",
  "https://x.com/Msypyhp/status/2138529100021293313",
];

function main(): void {
  if (posts.length !== 4) throw new Error(`expected 4 posts, got ${posts.length}`);
  if (new Set(posts).size !== posts.length) throw new Error("duplicate post links");
  for (const url of posts) console.log(url);
  console.log(site, account, playCode);
}

main();
