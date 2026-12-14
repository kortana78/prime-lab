# PRIME LAB · research session 03

Generated: 2026-12-14T09:58:32.349Z
Hardware: Intel(R) Core(TM) i5-8250U CPU @ 1.60GHz · win32 10.0.26200 · Node v22.20.0

## E-016 · Combined N−1/N+1 certificate with an N^(2/3) threshold

Runtime: 13811 ms

```json
{
  "theorem": "N odd. F− | N−1, Q = q^e | N+1 an odd prime power, gcd(F−,Q)=1. Certified witnesses give F−Q ≥ N^(2/3) ⇒ N prime (PL-P-016).",
  "structured": [
    {
      "family": "3·2^n+1",
      "N": "2353913150770005286438421033702874906038383291674012942337",
      "bits": 191,
      "Fminus": "2353913150770005286438421033702874906038383291674012942336",
      "Qodd": "1",
      "Qfull": "2",
      "Mbits": 191,
      "passesN": false,
      "passesN23": true,
      "gWitness": "10",
      "hOddWitness": null,
      "hFullWitness": {
        "D": "-7",
        "Q": "2"
      },
      "pocklington": true,
      "lucasPlus": false,
      "provenN23": false,
      "provenN": false,
      "provenAny": true,
      "properFactor": null,
      "modmuls": 4215
    },
    {
      "family": "3·2^n+1",
      "N": "364250417292324200797399107529409794995451282322276160234714826826044553475976593409",
      "bits": 278,
      "Fminus": "364250417292324200797399107529409794995451282322276160234714826826044553475976593408",
      "Qodd": "5",
      "Qfull": "10",
      "Mbits": 280,
      "passesN": true,
      "passesN23": true,
      "gWitness": "19",
      "hOddWitness": {
        "D": "13",
        "Q": "5"
      },
      "hFullWitness": {
        "D": "17",
        "Q": "10"
      },
      "pocklington": true,
      "lucasPlus": false,
      "provenN23": true,
      "provenN": true,
      "provenAny": true,
      "properFactor": null,
      "modmuls": 14083
    },
    {
      "family": "3·2^n+1",
      "N": "168709267295369864355395194038224319707613641936321873741278333972943909275180795136964025728895907143122034148757033567120309977081036238337819319282443644567553",
      "bits": 536,
      "Fminus": "168709267295369864355395194038224319707613641936321873741278333972943909275180795136964025728895907143122034148757033567120309977081036238337819319282443644567552",
      "Qodd": "97",
      "Qfull": "194",
      "Mbits": 543,
      "passesN": true,
      "passesN23": true,
      "gWitness": "5",
      "hOddWitness": {
        "D": "-7",
        "Q": "97"
      },
      "hFullWitness": {
        "D": "-7",
        "Q": "194"
      },
      "pocklington": true,
      "lucasPlus": false,
      "provenN23": true,
      "provenN": true,
      "provenAny": true,
      "properFactor": null,
      "modmuls": 7519
    },
    {
      "family": "3·2^n+1",
      "N": "141694071860561302568150267782788646685958349951984298414186036781942748596295579140231104356741371780743856723023662125819001424520984882414188483071705875887708275306889295062630025022952661720895385762427015323038415941269391819065465776094579478168682173573460111062256298902362388236366364521257046716570759439948201910918398315889887002694045096213499843728485479242141098275348972126364763059714902963774446743785725195920698922415072974097713801537471441328567623208542401097376341505151066896365589870792984775242447059533614566960215089867448404116033597749622976342044860407220413197878187408149054066170558931511745299886445747105400040271777922986016769",
      "bits": 2210,
      "Fminus": "141694071860561302568150267782788646685958349951984298414186036781942748596295579140231104356741371780743856723023662125819001424520984882414188483071705875887708275306889295062630025022952661720895385762427015323038415941269391819065465776094579478168682173573460111062256298902362388236366364521257046716570759439948201910918398315889887002694045096213499843728485479242141098275348972126364763059714902963774446743785725195920698922415072974097713801537471441328567623208542401097376341505151066896365589870792984775242447059533614566960215089867448404116033597749622976342044860407220413197878187408149054066170558931511745299886445747105400040271777922986016768",
      "Qodd": "149",
      "Qfull": "16390",
      "Mbits": 2217,
      "passesN": true,
      "passesN23": true,
      "gWitness": "11",
      "hOddWitness": {
        "D": "9",
        "Q": "149"
      },
      "hFullWitness": {
        "D": "17",
        "Q": "16390"
      },
      "pocklington": true,
      "lucasPlus": false,
      "provenN23": true,
      "provenN": true,
      "provenAny": true,
      "properFactor": null,
      "modmuls": 68732
    }
  ],
  "structuredAllProven": true,
  "structuredN23Count": 3,
  "synthetic": [
    {
      "Fminus": "166286588448",
      "Fplus": "100019",
      "t": "16",
      "knownSubset": {
        "Fminus": "100003",
        "Q": "100019",
        "Mbits": 34,
        "passesN": false,
        "passesN23": true,
        "provenN23": true,
        "gWitness": "2",
        "hWitness": "-11"
      },
      "N": "166286588449",
      "bits": 38,
      "Qodd": "100019",
      "Qfull": "166286588450",
      "Mbits": 54,
      "passesN": true,
      "passesN23": true,
      "gWitness": "13",
      "hOddWitness": {
        "D": "-11",
        "Q": "100019"
      },
      "hFullWitness": {
        "D": "-19",
        "Q": "166286588450"
      },
      "pocklington": true,
      "lucasPlus": true,
      "provenN23": true,
      "provenN": true,
      "provenAny": true,
      "properFactor": null,
      "modmuls": 2142
    },
    {
      "Fminus": "63391646692",
      "Fplus": "100049",
      "t": "6",
      "knownSubset": {
        "Fminus": "100043",
        "Q": "100049",
        "Mbits": 34,
        "passesN": false,
        "passesN23": true,
        "provenN23": true,
        "gWitness": "2",
        "hWitness": "5"
      },
      "N": "63391646693",
      "bits": 36,
      "Qodd": "105601",
      "Qfull": "63391646694",
      "Mbits": 53,
      "passesN": true,
      "passesN23": true,
      "gWitness": "2",
      "hOddWitness": {
        "D": "5",
        "Q": "105601"
      },
      "hFullWitness": {
        "D": "17",
        "Q": "63391646694"
      },
      "pocklington": true,
      "lucasPlus": true,
      "provenN23": true,
      "provenN": true,
      "provenAny": true,
      "properFactor": null,
      "modmuls": 1162
    },
    {
      "Fminus": "158532912282",
      "Fplus": "100069",
      "t": "15",
      "knownSubset": {
        "Fminus": "100057",
        "Q": "100069",
        "Mbits": 34,
        "passesN": false,
        "passesN23": true,
        "provenN23": true,
        "gWitness": "2",
        "hWitness": "-7"
      },
      "N": "158532912283",
      "bits": 38,
      "Qodd": "100069",
      "Qfull": "158532912284",
      "Mbits": 54,
      "passesN": true,
      "passesN23": true,
      "gWitness": "7",
      "hOddWitness": {
        "D": "-7",
        "Q": "100069"
      },
      "hFullWitness": {
        "D": "-11",
        "Q": "158532912284"
      },
      "pocklington": true,
      "lucasPlus": true,
      "provenN23": true,
      "provenN": true,
      "provenAny": true,
      "properFactor": null,
      "modmuls": 1445
    },
    {
      "Fminus": "333353400226",
      "Fplus": "200009",
      "t": "8",
      "knownSubset": {
        "Fminus": "200003",
        "Q": "200009",
        "Mbits": 36,
        "passesN": false,
        "passesN23": true,
        "provenN23": true,
        "gWitness": "2",
        "hWitness": "5"
      },
      "N": "333353400227",
      "bits": 39,
      "Qodd": "200009",
      "Qfull": "333353400228",
      "Mbits": 56,
      "passesN": true,
      "passesN23": true,
      "gWitness": "2",
      "hOddWitness": {
        "D": "5",
        "Q": "200009"
      },
      "hFullWitness": {
        "D": "5",
        "Q": "333353400228"
      },
      "pocklington": true,
      "lucasPlus": true,
      "provenN23": true,
      "provenN": true,
      "provenAny": true,
      "properFactor": null,
      "modmuls": 817
    },
    {
      "Fminus": "775058950810",
      "Fplus": "500029",
      "t": "3",
      "knownSubset": {
        "Fminus": "500009",
        "Q": "500029",
        "Mbits": 38,
        "passesN": false,
        "passesN23": true,
        "provenN23": true,
        "gWitness": "2",
        "hWitness": "-11"
      },
      "N": "775058950811",
      "bits": 40,
      "Qodd": "500029",
      "Qfull": "775058950812",
      "Mbits": 59,
      "passesN": true,
      "passesN23": true,
      "gWitness": "2",
      "hOddWitness": {
        "D": "-11",
        "Q": "500029"
      },
      "hFullWitness": {
        "D": "-11",
        "Q": "775058950812"
      },
      "pocklington": true,
      "lucasPlus": true,
      "provenN23": true,
      "provenN": true,
      "provenAny": true,
      "properFactor": null,
      "modmuls": 650
    }
  ],
  "syntheticAllPassN23": true,
  "syntheticAllFailN": false,
  "syntheticAllProvenN23": true,
  "knownSubsetAllPassN23": true,
  "knownSubsetAllFailN": true,
  "knownSubsetAllProven": true,
  "compositeTested": 270,
  "falseCertificates": 0
}
```

## E-017 · Strong Lucas test: validation and Baillie-PSW evidence below 10^6

Runtime: 2910 ms

```json
{
  "selfCheckLucasUVAgaistIteration": true,
  "primesTestedBelow1e5": "all passed",
  "primeFalseNegatives": 0,
  "firstPrimeFailures": [],
  "lucasPseudoprimesBelow1e5": 12,
  "firstLucasPseudoprimes": [
    5459,
    5777,
    10877,
    16109,
    18971,
    22499,
    24569,
    25199,
    40309,
    58519
  ],
  "strongBase2PseudoprimesBelow1e6": 34,
  "strongBase2PseudoprimesPassingLucas": 0,
  "bailliePSWPassersBelow1e6": 0,
  "firstBpswSurvivors": [],
  "carmichaelBelow1e5": 16,
  "carmichaelPassingLucas": 0
}
```

## E-018 · Discriminant divisor restrictions and self-character for centered palindromes

Runtime: 226 ms

```json
{
  "theorem": "For p an odd prime with p ∤ 2aΔ and p | P(a,b,k), Δ = b²−4a² is a nonzero square mod p, so (Δ/p)=1; hence p lies in explicit classes mod 4|Δ| (PL-P-017). Applying the character to P itself: (Δ/P)=−1 proves P composite.",
  "classes": 90,
  "selfCharacterBarren": 14,
  "newBarrenBeyondSession02": 0,
  "probablePrimeCharacterViolations": 0,
  "smallPrimeFactorChecks": 756,
  "smallPrimeFactorViolations": 0,
  "negativeCharacterClasses": [
    "11",
    "14",
    "17",
    "30",
    "33",
    "39",
    "70",
    "71",
    "74",
    "77",
    "90",
    "93",
    "96",
    "99"
  ],
  "table": [
    {
      "class": "10",
      "Delta": -4,
      "modulus": 16,
      "period": 1,
      "minus1": 0,
      "zero": 0,
      "plus1": 4,
      "allNonResidue": false,
      "primeK": 1
    },
    {
      "class": "11",
      "Delta": -3,
      "modulus": 12,
      "period": 1,
      "minus1": 0,
      "zero": 2,
      "plus1": 0,
      "allNonResidue": true,
      "primeK": null
    },
    {
      "class": "13",
      "Delta": 5,
      "modulus": 20,
      "period": 1,
      "minus1": 0,
      "zero": 0,
      "plus1": 2,
      "allNonResidue": false,
      "primeK": 1
    },
    {
      "class": "14",
      "Delta": 12,
      "modulus": 48,
      "period": 1,
      "minus1": 0,
      "zero": 4,
      "plus1": 0,
      "allNonResidue": true,
      "primeK": null
    },
    {
      "class": "15",
      "Delta": 21,
      "modulus": 84,
      "period": 6,
      "minus1": 0,
      "zero": 1,
      "plus1": 6,
      "allNonResidue": false,
      "primeK": 1
    },
    {
      "class": "16",
      "Delta": 32,
      "modulus": 128,
      "period": 1,
      "minus1": 0,
      "zero": 0,
      "plus1": 7,
      "allNonResidue": false,
      "primeK": 2
    },
    {
      "class": "17",
      "Delta": 45,
      "modulus": 180,
      "period": 1,
      "minus1": 0,
      "zero": 2,
      "plus1": 0,
      "allNonResidue": true,
      "primeK": null
    },
    {
      "class": "18",
      "Delta": 60,
      "modulus": 240,
      "period": 1,
      "minus1": 0,
      "zero": 0,
      "plus1": 4,
      "allNonResidue": false,
      "primeK": 1
    },
    {
      "class": "19",
      "Delta": 77,
      "modulus": 308,
      "period": 6,
      "minus1": 0,
      "zero": 4,
      "plus1": 3,
      "allNonResidue": false,
      "primeK": 1
    },
    {
      "class": "30",
      "Delta": -36,
      "modulus": 144,
      "period": 1,
      "minus1": 0,
      "zero": 4,
      "plus1": 0,
      "allNonResidue": true,
      "primeK": null
    },
    {
      "class": "31",
      "Delta": -35,
      "modulus": 140,
      "period": 6,
      "minus1": 0,
      "zero": 1,
      "plus1": 6,
      "allNonResidue": false,
      "primeK": 1
    },
    {
      "class": "32",
      "Delta": -32,
      "modulus": 128,
      "period": 1,
      "minus1": 0,
      "zero": 0,
      "plus1": 7,
      "allNonResidue": false,
      "primeK": 2
    },
    {
      "class": "33",
      "Delta": -27,
      "modulus": 108,
      "period": 3,
      "minus1": 0,
      "zero": 4,
      "plus1": 0,
      "allNonResidue": true,
      "primeK": null
    },
    {
      "class": "34",
      "Delta": -20,
      "modulus": 80,
      "period": 1,
      "minus1": 0,
      "zero": 0,
      "plus1": 4,
      "allNonResidue": false,
      "primeK": 2
    },
    {
      "class": "35",
      "Delta": -11,
      "modulus": 44,
      "period": 2,
      "minus1": 0,
      "zero": 1,
      "plus1": 2,
      "allNonResidue": false,
      "primeK": 1
    },
    {
      "class": "37",
      "Delta": 13,
      "modulus": 52,
      "period": 6,
      "minus1": 0,
      "zero": 1,
      "plus1": 6,
      "allNonResidue": false,
      "primeK": 1
    },
    {
      "class": "38",
      "Delta": 28,
      "modulus": 112,
      "period": 6,
      "minus1": 0,
      "zero": 1,
      "plus1": 8,
      "allNonResidue": false,
      "primeK": 1
    },
    {
      "class": "39",
      "Delta": 45,
      "modulus": 180,
      "period": 1,
      "minus1": 0,
      "zero": 2,
      "plus1": 0,
      "allNonResidue": true,
      "primeK": null
    },
    {
      "class": "70",
      "Delta": -196,
      "modulus": 784,
      "period": 42,
      "minus1": 0,
      "zero": 45,
      "plus1": 0,
      "allNonResidue": true,
      "primeK": null
    },
    {
      "class": "71",
      "Delta": -195,
      "modulus": 780,
      "period": 6,
      "minus1": 0,
      "zero": 7,
      "plus1": 0,
      "allNonResidue": true,
      "primeK": null
    },
    {
      "class": "72",
      "Delta": -192,
      "modulus": 768,
      "period": 1,
      "minus1": 0,
      "zero": 0,
      "plus1": 8,
      "allNonResidue": false,
      "primeK": 1
    },
    {
      "class": "73",
      "Delta": -187,
      "modulus": 748,
      "period": 16,
      "minus1": 0,
      "zero": 10,
      "plus1": 7,
      "allNonResidue": false,
      "primeK": 10
    },
    {
      "class": "74",
      "Delta": -180,
      "modulus": 720,
      "period": 1,
      "minus1": 0,
      "zero": 4,
      "plus1": 0,
      "allNonResidue": true,
      "primeK": null
    },
    {
      "class": "75",
      "Delta": -171,
      "modulus": 684,
      "period": 18,
      "minus1": 0,
      "zero": 1,
      "plus1": 18,
      "allNonResidue": false,
      "primeK": 1
    },
    {
      "class": "76",
      "Delta": -160,
      "modulus": 640,
      "period": 1,
      "minus1": 0,
      "zero": 0,
      "plus1": 7,
      "allNonResidue": false,
      "primeK": 2
    },
    {
      "class": "77",
      "Delta": -147,
      "modulus": 588,
      "period": 42,
      "minus1": 0,
      "zero": 43,
      "plus1": 0,
      "allNonResidue": true,
      "primeK": null
    },
    {
      "class": "78",
      "Delta": -132,
      "modulus": 528,
      "period": 2,
      "minus1": 0,
      "zero": 2,
      "plus1": 3,
      "allNonResidue": false,
      "primeK": 1
    },
    {
      "class": "79",
      "Delta": -115,
      "modulus": 460,
      "period": 22,
      "minus1": 0,
      "zero": 1,
      "plus1": 22,
      "allNonResidue": false,
      "primeK": 1
    },
    {
      "class": "90",
      "Delta": -324,
      "modulus": 1296,
      "period": 9,
      "minus1": 0,
      "zero": 12,
      "plus1": 0,
      "allNonResidue": true,
      "primeK": null
    },
    {
      "class": "91",
      "Delta": -323,
      "modulus": 1292,
      "period": 144,
      "minus1": 0,
      "zero": 16,
      "plus1": 129,
      "allNonResidue": false,
      "primeK": 1
    },
    {
      "class": "92",
      "Delta": -320,
      "modulus": 1280,
      "period": 1,
      "minus1": 0,
      "zero": 0,
      "plus1": 8,
      "allNonResidue": false,
      "primeK": 1
    },
    {
      "class": "93",
      "Delta": -315,
      "modulus": 1260,
      "period": 6,
      "minus1": 0,
      "zero": 7,
      "plus1": 0,
      "allNonResidue": true,
      "primeK": null
    },
    {
      "class": "94",
      "Delta": -308,
      "modulus": 1232,
      "period": 6,
      "minus1": 0,
      "zero": 6,
      "plus1": 3,
      "allNonResidue": false,
      "primeK": null
    },
    {
      "class": "95",
      "Delta": -299,
      "modulus": 1196,
      "period": 66,
      "minus1": 0,
      "zero": 14,
      "plus1": 53,
      "allNonResidue": false,
      "primeK": 4
    },
    {
      "class": "96",
      "Delta": -288,
      "modulus": 1152,
      "period": 1,
      "minus1": 0,
      "zero": 7,
      "plus1": 0,
      "allNonResidue": true,
      "primeK": null
    },
    {
      "class": "97",
      "Delta": -275,
      "modulus": 1100,
      "period": 2,
      "minus1": 0,
      "zero": 2,
      "plus1": 1,
      "allNonResidue": false,
      "primeK": 2
    },
    {
      "class": "98",
      "Delta": -260,
      "modulus": 1040,
      "period": 6,
      "minus1": 0,
      "zero": 1,
      "plus1": 8,
      "allNonResidue": false,
      "primeK": 10
    },
    {
      "class": "99",
      "Delta": -243,
      "modulus": 972,
      "period": 27,
      "minus1": 0,
      "zero": 28,
      "plus1": 0,
      "allNonResidue": true,
      "primeK": null
    }
  ]
}
```

## E-019 · Cunningham chains: structure, admissibility and recursive certificates

Runtime: 78 ms

```json
{
  "limit": 1000000,
  "safePrimeCount": 4322,
  "safePrimeResidueViolations": 0,
  "theorem": "If p>3 and 2p+1 are both prime, then p ≡ 5 (mod 6).",
  "lengthCounts": {
    "2": 3486,
    "3": 359,
    "4": 33,
    "5": 3,
    "6": 1
  },
  "exampleChains": [
    {
      "start": 3,
      "length": 2,
      "terms": [
        3,
        7
      ]
    },
    {
      "start": 29,
      "length": 2,
      "terms": [
        29,
        59
      ]
    },
    {
      "start": 41,
      "length": 3,
      "terms": [
        41,
        83,
        167
      ]
    },
    {
      "start": 53,
      "length": 2,
      "terms": [
        53,
        107
      ]
    },
    {
      "start": 89,
      "length": 6,
      "terms": [
        89,
        179,
        359,
        719,
        1439,
        2879
      ]
    },
    {
      "start": 113,
      "length": 2,
      "terms": [
        113,
        227
      ]
    },
    {
      "start": 131,
      "length": 2,
      "terms": [
        131,
        263
      ]
    },
    {
      "start": 173,
      "length": 2,
      "terms": [
        173,
        347
      ]
    }
  ],
  "admissibility": {
    "2": {
      "fraction": 0.0989010989010989,
      "perQ": {
        "3": {
          "allowed": 1,
          "q": 3,
          "fraction": 0.3333333333333333
        },
        "5": {
          "allowed": 3,
          "q": 5,
          "fraction": 0.6
        },
        "7": {
          "allowed": 5,
          "q": 7,
          "fraction": 0.7142857142857143
        },
        "11": {
          "allowed": 9,
          "q": 11,
          "fraction": 0.8181818181818182
        },
        "13": {
          "allowed": 11,
          "q": 13,
          "fraction": 0.8461538461538461
        }
      }
    },
    "3": {
      "fraction": 0.042624042624042624,
      "perQ": {
        "3": {
          "allowed": 1,
          "q": 3,
          "fraction": 0.3333333333333333
        },
        "5": {
          "allowed": 2,
          "q": 5,
          "fraction": 0.4
        },
        "7": {
          "allowed": 4,
          "q": 7,
          "fraction": 0.5714285714285714
        },
        "11": {
          "allowed": 8,
          "q": 11,
          "fraction": 0.7272727272727273
        },
        "13": {
          "allowed": 10,
          "q": 13,
          "fraction": 0.7692307692307693
        }
      }
    },
    "4": {
      "fraction": 0.01678321678321678,
      "perQ": {
        "3": {
          "allowed": 1,
          "q": 3,
          "fraction": 0.3333333333333333
        },
        "5": {
          "allowed": 1,
          "q": 5,
          "fraction": 0.2
        },
        "7": {
          "allowed": 4,
          "q": 7,
          "fraction": 0.5714285714285714
        },
        "11": {
          "allowed": 7,
          "q": 11,
          "fraction": 0.6363636363636364
        },
        "13": {
          "allowed": 9,
          "q": 13,
          "fraction": 0.6923076923076923
        }
      }
    },
    "5": {
      "fraction": 0.012787212787212785,
      "perQ": {
        "3": {
          "allowed": 1,
          "q": 3,
          "fraction": 0.3333333333333333
        },
        "5": {
          "allowed": 1,
          "q": 5,
          "fraction": 0.2
        },
        "7": {
          "allowed": 4,
          "q": 7,
          "fraction": 0.5714285714285714
        },
        "11": {
          "allowed": 6,
          "q": 11,
          "fraction": 0.5454545454545454
        },
        "13": {
          "allowed": 8,
          "q": 13,
          "fraction": 0.6153846153846154
        }
      }
    }
  },
  "longestChain": {
    "start": 89,
    "length": 6,
    "terms": [
      89,
      179,
      359,
      719,
      1439,
      2879
    ]
  },
  "recursiveCertificate": [
    {
      "N": 89,
      "bits": 7,
      "proven": true,
      "pocklington": true,
      "witness": "3",
      "modmuls": 38
    },
    {
      "N": 179,
      "bits": 8,
      "proven": true,
      "pocklington": true,
      "witness": "2",
      "modmuls": 23
    },
    {
      "N": 359,
      "bits": 9,
      "proven": true,
      "pocklington": true,
      "witness": "7",
      "modmuls": 152
    },
    {
      "N": 719,
      "bits": 10,
      "proven": true,
      "pocklington": true,
      "witness": "11",
      "modmuls": 292
    },
    {
      "N": 1439,
      "bits": 11,
      "proven": true,
      "pocklington": true,
      "witness": "7",
      "modmuls": 200
    },
    {
      "N": 2879,
      "bits": 12,
      "proven": true,
      "pocklington": true,
      "witness": "7",
      "modmuls": 224
    }
  ],
  "recursiveAllProven": true
}
```

## E-020 · Lucas V_n families: exponent theorem and the Lucas-Lehmer identity

Runtime: 81 ms

```json
{
  "definition": "V_0=2, V_1=t, V_n=t V_{n-1}-V_{n-2}",
  "theorem": "If V_n is prime and n>1, then n is prime or a power of 2 (PL-P-018).",
  "families": [
    {
      "t": "3",
      "primeIndices": [
        "0",
        "1",
        "2",
        "4",
        "8"
      ]
    },
    {
      "t": "5",
      "primeIndices": [
        "0",
        "1",
        "2",
        "16"
      ]
    },
    {
      "t": "7",
      "primeIndices": [
        "0",
        "1",
        "2",
        "4"
      ]
    },
    {
      "t": "9",
      "primeIndices": [
        "0",
        "2"
      ]
    },
    {
      "t": "11",
      "primeIndices": [
        "0",
        "1",
        "4"
      ]
    }
  ],
  "exponentViolations": [],
  "lucasLehmerIdentity": [
    {
      "m": 0,
      "V": "4",
      "s": "4",
      "equal": true
    },
    {
      "m": 1,
      "V": "14",
      "s": "14",
      "equal": true
    },
    {
      "m": 2,
      "V": "194",
      "s": "194",
      "equal": true
    },
    {
      "m": 3,
      "V": "37634",
      "s": "37634",
      "equal": true
    },
    {
      "m": 4,
      "V": "1416317954",
      "s": "1416317954",
      "equal": true
    },
    {
      "m": 5,
      "V": "2005956546822746114",
      "s": "2005956546822746114",
      "equal": true
    },
    {
      "m": 6,
      "V": "4023861667741036022825635656102100994",
      "s": "4023861667741036022825635656102100994",
      "equal": true
    }
  ],
  "llAllEqual": true
}
```

## E-021 · Divisors in residue classes: an N^(1/3) primality criterion (exact prototype)

Runtime: 707 ms

```json
{
  "theorem": "If every prime divisor of N lies in one of two coprime classes mod M and M > N^(1/3), then all divisors in those classes determine N's primality (PL-P-019).",
  "implementation": "Exact enumeration of the two classes up to sqrt(N), O(sqrt(N)/M) iterations, not Lenstra's polynomial algorithm. Lenstra's 1984 paper was located but is a scanned image without a text layer in this environment.",
  "bruteForceChecked": 55,
  "bruteForceMismatches": 0,
  "parameterPair": {
    "Fminus": "100003",
    "Fplus": "100019",
    "M": "10002200057"
  },
  "primeCases": [
    {
      "regime": "M > N^(2/3)",
      "t": "16",
      "N": "166286588449",
      "bits": 38,
      "Fminus": "100003",
      "Q": "100019",
      "Mbits": 34,
      "passesN13": true,
      "passesN23": true,
      "witnesses": true,
      "rMinus": "6251387537",
      "divisors": [
        "1",
        "166286588449"
      ],
      "decision": "prime"
    },
    {
      "regime": "N^(1/2) < M < N^(2/3)",
      "t": "100062",
      "N": "1000846393491071",
      "bits": 50,
      "Fminus": "100003",
      "Q": "100019",
      "Mbits": 34,
      "passesN13": true,
      "passesN23": false,
      "witnesses": true,
      "rMinus": "6251387537",
      "divisors": [
        "1",
        "1000846393491071"
      ],
      "decision": "prime"
    },
    {
      "regime": "N^(1/3) < M < N^(1/2)",
      "t": "10002200076",
      "N": "100044006176543991869",
      "bits": 67,
      "Fminus": "100003",
      "Q": "100019",
      "Mbits": 34,
      "passesN13": true,
      "passesN23": false,
      "witnesses": true,
      "rMinus": "6251387537",
      "divisors": [
        "1",
        "100044006176543991869"
      ],
      "decision": "prime"
    }
  ],
  "allPrimeDecisionsCorrect": true,
  "primeCasesWithoutOldN23Criterion": 2,
  "compositeTested": 8,
  "compositesWithBothWitnesses": 0,
  "compositeDetected": 0,
  "compositeSamples": [
    {
      "N": "100044005996504390843",
      "witnesses": false,
      "divisors": [
        "1",
        "100044005996504390843"
      ]
    },
    {
      "N": "100044006016508790957",
      "witnesses": false,
      "divisors": [
        "1",
        "100044006016508790957"
      ]
    },
    {
      "N": "100044006036513191071",
      "witnesses": false,
      "divisors": [
        "1",
        "100044006036513191071"
      ]
    }
  ]
}
```

## E-022 · Lucas V_n order theorem and the 4n residue sieve

Runtime: 103076 ms

```json
{
  "theorem": "If V_n(t) is an odd prime p with p∤(t^2−4), then p ≡ (−1/p) (mod 4n), equivalently V_n mod 4n is 1 or 4n−1 (PL-P-020).",
  "limit": 200000,
  "exponentTheoremApplied": "only n prime or a power of 2",
  "rows": [
    {
      "t": 3,
      "candidates": 18001,
      "residueSurvivors": 23,
      "reduction": 0.0013,
      "mrPrimesBelow5000": 4,
      "survivorExamples": [
        1,
        2,
        4,
        8,
        13,
        16
      ]
    },
    {
      "t": 5,
      "candidates": 18001,
      "residueSurvivors": 19,
      "reduction": 0.0011,
      "mrPrimesBelow5000": 3,
      "survivorExamples": [
        1,
        2,
        4,
        8,
        13,
        16
      ]
    },
    {
      "t": 7,
      "candidates": 18001,
      "residueSurvivors": 19,
      "reduction": 0.0011,
      "mrPrimesBelow5000": 3,
      "survivorExamples": [
        1,
        2,
        4,
        8,
        16,
        29
      ]
    },
    {
      "t": 9,
      "candidates": 18001,
      "residueSurvivors": 20,
      "reduction": 0.0011,
      "mrPrimesBelow5000": 1,
      "survivorExamples": [
        1,
        2,
        4,
        8,
        16,
        32
      ]
    },
    {
      "t": 11,
      "candidates": 18001,
      "residueSurvivors": 20,
      "reduction": 0.0011,
      "mrPrimesBelow5000": 2,
      "survivorExamples": [
        1,
        2,
        4,
        8,
        16,
        32
      ]
    }
  ],
  "violations": []
}
```
