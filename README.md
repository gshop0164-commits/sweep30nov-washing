# The Funniest Thing Your Washing Machine Would Say

![badge](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)
![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/gshop0164-commits/sweep30nov-washing/rank.svg)
![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/gshop0164-commits/sweep30nov-washing/reward.svg)

One short line in the washing machine's own voice — smug about the sock count,
wounded about nothing, and charging rent for every sock it has ever swallowed.

## The line

> "I've eaten one sock from every load since 2019. I'm not broken — I'm collecting rent."

## How it works

`main.ts` (Node, no dependencies) writes that single line to `/output/entry.txt`.
The gate requires UTF-8 text of 1 to 280 characters, not only white space; this
line is well inside the limit.

Run it:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
