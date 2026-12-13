# Two negative quartics sharing three labels, exceptional singleton

Use exactly the setting and proof of spectral/overlap4deriv.md, but \(c=k_o\) is 0 or 3, and \(m,n\in\{1,2\}\). No other departures are allowed. The checker rules out every such bounded derivative. The actual quintics intersect in four labels.

Run `node dual3c.js > dual3c.json`. Neither the link, parity and vertex equations nor their projected catalogs depend on c. In pre the activity interval 50–51 is enlarged to 49–52 for preliminary screening. In inv require exact c=0 or 3, with \(49+c\) activities and \(36+c+m+n\) positive quartets, subtracting known counts to obtain the remaining budgets. No tail-size assumption is used: the guard covers all 70 available quartets. At direct evaluation recover c from the positive count and check it belongs to the indicated set. Both the monomial transform and the signed Fourier summation on every input are checked at every terminal, as in the original.

Swapping the two wings covers transposed magnitudes. Ledger:

|m,n|initial|trim|mult|joined|row sets|compatible counts|arc|complete|last mixed|terminal tests|parity|pairs|bounded|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|1,1|97|93|45|45|38978|14710|2782|17652|19|226|7|6|0|
|1,2|418|330|34|33|614|249|35|76|0|0|0|0|0|
|2,2|948|537|26|25|1571|1499|676|2146|0|0|0|0|0|

The six terminal records have 38 positives, hence c=0. All are distinct and yield \(\max|16p|=32\). Their positive supports are stored after the magnitude pair in each residual row of the receipt. The negative masks are 15 and 23.
