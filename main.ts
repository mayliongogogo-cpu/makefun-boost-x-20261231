export const playCode = "makefun-plume-slate-pocket";
export const site = "https://make.fun";
export const account = "@makefunai";
export const posts: string[] = [
  "https://x.com/Msypyhp/status/2138527203197633005",
  "https://x.com/Msypyhp/status/2138527950840709423",
  "https://x.com/Msypyhp/status/2138528556342992935",
  "https://x.com/Msypyhp/status/2138529100021293313",
];

export function main(): void {
  if (posts.length !== 4) {
    throw new Error(`Expected 4 posts, got ${posts.length}`);
  }
  if (new Set(posts).size !== posts.length) {
    throw new Error("Posts must not contain duplicates");
  }
  for (const post of posts) {
    console.log(post);
  }
  console.log(site);
  console.log(account);
  console.log(playCode);
}

main();
