# PRIME LAB · Experiment summary

Generated: 2026-12-14T04:35:38.262Z
Hardware: Intel(R) Core(TM) i5-8250U CPU @ 1.60GHz · win32 10.0.26200 · Node v22.20.0

## E-001 · Correctness cross-check of Fermat, Miller-Rabin and Solovay-Strassen against trial division

Runtime: 2251 ms

```json
{
  "range": "2 <= n < 100000",
  "bases": "first five primes: 2,3,5,7,11",
  "falseNegatives": 0,
  "millerRabinFalsePositives": 0,
  "solovayStrassenFalsePositives": 0,
  "fermatFalsePositives": 2,
  "firstFermatLiars": [
    29341,
    46657
  ],
  "carmichaelNumbersBelowLimit": 16,
  "firstCarmichaelNumbers": [
    561,
    1105,
    1729,
    2465,
    2821,
    6601,
    8911,
    10585,
    15841,
    29341,
    41041,
    46657
  ]
}
```

## E-002 · Cost profile of classical tests by input size (12 bases for MR/SS/Fermat)

Runtime: 14090 ms

```json
{
  "repeats": 5,
  "rows": [
    {
      "bits": 32,
      "trialDivisionMs": 5.651,
      "trialDivisions": 5989,
      "millerRabinMs": 0.1768,
      "millerRabinModMuls": 481,
      "solovayStrassenMs": 0.281,
      "solovayStrassenModMuls": 492,
      "fermatMs": 0.2713,
      "fermatModMuls": 504
    },
    {
      "bits": 64,
      "trialDivisionMs": 86.5904,
      "trialDivisions": 78498,
      "millerRabinMs": 1.0055,
      "millerRabinModMuls": 1166,
      "solovayStrassenMs": 1.286,
      "solovayStrassenModMuls": 1176,
      "fermatMs": 0.952,
      "fermatModMuls": 1188
    },
    {
      "bits": 128,
      "trialDivisionMs": 99.2551,
      "trialDivisions": 78498,
      "millerRabinMs": 6.2771,
      "millerRabinModMuls": 2256,
      "solovayStrassenMs": 6.1528,
      "solovayStrassenModMuls": 2256,
      "fermatMs": 5.8169,
      "fermatModMuls": 2268
    },
    {
      "bits": 256,
      "trialDivisionMs": 128.3449,
      "trialDivisions": 78498,
      "millerRabinMs": 20.4034,
      "millerRabinModMuls": 4603,
      "solovayStrassenMs": 20.7462,
      "solovayStrassenModMuls": 4608,
      "fermatMs": 21.2033,
      "fermatModMuls": 4620
    },
    {
      "bits": 512,
      "trialDivisionMs": 113.1414,
      "trialDivisions": 78498,
      "millerRabinMs": 76.1071,
      "millerRabinModMuls": 9366,
      "solovayStrassenMs": 83.8441,
      "solovayStrassenModMuls": 9372,
      "fermatMs": 70.6628,
      "fermatModMuls": 9384
    },
    {
      "bits": 1024,
      "trialDivisionMs": 164.0344,
      "trialDivisions": 78498,
      "millerRabinMs": 442.1447,
      "millerRabinModMuls": 18942,
      "solovayStrassenMs": 456.3358,
      "solovayStrassenModMuls": 18948,
      "fermatMs": 470.092,
      "fermatModMuls": 18960
    }
  ]
}
```

## E-003 · Smallest strong pseudoprimes to the first k prime bases

Runtime: 2676 ms

```json
{
  "searchLimit": 2000000,
  "smallestToBase2": 2047,
  "smallestToBases2and3": 1373653,
  "notSearched": "k >= 3 (the known value exceeds this search budget)"
}
```

## E-004 · Palindromic prime counts by decimal length up to 10 digits

Runtime: 15963 ms

```json
{
  "counts": [
    {
      "digits": 2,
      "checked": 9,
      "probablePrimes": 1,
      "first": 11,
      "evenLength": true
    },
    {
      "digits": 3,
      "checked": 90,
      "probablePrimes": 15,
      "first": 101,
      "evenLength": false
    },
    {
      "digits": 4,
      "checked": 90,
      "probablePrimes": 0,
      "first": null,
      "evenLength": true
    },
    {
      "digits": 5,
      "checked": 900,
      "probablePrimes": 93,
      "first": 10301,
      "evenLength": false
    },
    {
      "digits": 6,
      "checked": 900,
      "probablePrimes": 0,
      "first": null,
      "evenLength": true
    },
    {
      "digits": 7,
      "checked": 9000,
      "probablePrimes": 668,
      "first": 1003001,
      "evenLength": false
    },
    {
      "digits": 8,
      "checked": 9000,
      "probablePrimes": 0,
      "first": null,
      "evenLength": true
    },
    {
      "digits": 9,
      "checked": 90000,
      "probablePrimes": 5172,
      "first": 100030001,
      "evenLength": false
    },
    {
      "digits": 10,
      "checked": 90000,
      "probablePrimes": 0,
      "first": null,
      "evenLength": true
    }
  ]
}
```

## E-005 · Repunit R_n = (10^n-1)/9: probable primes for prime n up to 1000

Runtime: 20405 ms

```json
{
  "hits": [
    2,
    19,
    23,
    317
  ],
  "testedPrimeExponents": 168,
  "compositeCount": 164
}
```

## E-006 · Repdigits d·R_n are composite for every d>1

Runtime: 4 ms

```json
{
  "tested": 2392,
  "violations": 0,
  "range": "d = 2..9, n = 1..300"
}
```

## E-007 · Polynomial and exponential prime families: n^2+n+41, n^2+1, 2^n+1

Runtime: 10761 ms

```json
{
  "euler": {
    "initialPrimeRunLength": 40,
    "lastPrimeN": 39,
    "firstFailures": [
      {
        "n": 40,
        "value": 1681
      },
      {
        "n": 41,
        "value": 1763
      },
      {
        "n": 44,
        "value": 2021
      },
      {
        "n": 49,
        "value": 2491
      },
      {
        "n": 56,
        "value": 3233
      },
      {
        "n": 65,
        "value": 4331
      },
      {
        "n": 76,
        "value": 5893
      },
      {
        "n": 81,
        "value": 6683
      },
      {
        "n": 82,
        "value": 6847
      },
      {
        "n": 84,
        "value": 7181
      },
      {
        "n": 87,
        "value": 7697
      },
      {
        "n": 89,
        "value": 8051
      }
    ]
  },
  "n2plus1": {
    "tested": 100000,
    "probablePrimeCount": 6656,
    "first": [
      {
        "n": 1,
        "prime": 2
      },
      {
        "n": 2,
        "prime": 5
      },
      {
        "n": 4,
        "prime": 17
      },
      {
        "n": 6,
        "prime": 37
      },
      {
        "n": 10,
        "prime": 101
      },
      {
        "n": 14,
        "prime": 197
      },
      {
        "n": 16,
        "prime": 257
      },
      {
        "n": 20,
        "prime": 401
      },
      {
        "n": 24,
        "prime": 577
      },
      {
        "n": 26,
        "prime": 677
      },
      {
        "n": 36,
        "prime": 1297
      },
      {
        "n": 40,
        "prime": 1601
      }
    ]
  },
  "twoPowPlus1": [
    {
      "exponent": 1,
      "value": "3",
      "isPowerOfTwo": true,
      "probablePrime": true
    },
    {
      "exponent": 2,
      "value": "5",
      "isPowerOfTwo": true,
      "probablePrime": true
    },
    {
      "exponent": 3,
      "value": "9",
      "isPowerOfTwo": false,
      "probablePrime": false
    },
    {
      "exponent": 4,
      "value": "17",
      "isPowerOfTwo": true,
      "probablePrime": true
    },
    {
      "exponent": 5,
      "value": "33",
      "isPowerOfTwo": false,
      "probablePrime": false
    },
    {
      "exponent": 6,
      "value": "65",
      "isPowerOfTwo": false,
      "probablePrime": false
    },
    {
      "exponent": 7,
      "value": "129",
      "isPowerOfTwo": false,
      "probablePrime": false
    },
    {
      "exponent": 8,
      "value": "257",
      "isPowerOfTwo": true,
      "probablePrime": true
    },
    {
      "exponent": 9,
      "value": "513",
      "isPowerOfTwo": false,
      "probablePrime": false
    },
    {
      "exponent": 10,
      "value": "1025",
      "isPowerOfTwo": false,
      "probablePrime": false
    },
    {
      "exponent": 11,
      "value": "2049",
      "isPowerOfTwo": false,
      "probablePrime": false
    },
    {
      "exponent": 12,
      "value": "4097",
      "isPowerOfTwo": false,
      "probablePrime": false
    },
    {
      "exponent": 13,
      "value": "8193",
      "isPowerOfTwo": false,
      "probablePrime": false
    },
    {
      "exponent": 14,
      "value": "16385",
      "isPowerOfTwo": false,
      "probablePrime": false
    },
    {
      "exponent": 15,
      "value": "32769",
      "isPowerOfTwo": false,
      "probablePrime": false
    },
    {
      "exponent": 16,
      "value": "65537",
      "isPowerOfTwo": true,
      "probablePrime": true
    },
    {
      "exponent": 17,
      "value": "131073",
      "isPowerOfTwo": false,
      "probablePrime": false
    },
    {
      "exponent": 18,
      "value": "262145",
      "isPowerOfTwo": false,
      "probablePrime": false
    },
    {
      "exponent": 19,
      "value": "524289",
      "isPowerOfTwo": false,
      "probablePrime": false
    },
    {
      "exponent": 20,
      "value": "1048577",
      "isPowerOfTwo": false,
      "probablePrime": false
    }
  ],
  "F5": {
    "value": "4294967297",
    "factors": [
      "641",
      "6700417"
    ],
    "verified": true
  }
}
```

## E-008 · Centered palindromic triples: prime counts by digit class and length (k <= 100)

Runtime: 9183 ms

```json
{
  "definition": "P(a,b,k) = a·10^(2k) + b·10^k + a, with a in 1..9, b in 0..9",
  "kRange": "1..100",
  "topClasses": [
    {
      "a": 1,
      "b": 8,
      "tested": 100,
      "primes": 9,
      "obstructedBy11": 0,
      "digitSumMod3": 1
    },
    {
      "a": 1,
      "b": 3,
      "tested": 100,
      "primes": 8,
      "obstructedBy11": 0,
      "digitSumMod3": 2
    },
    {
      "a": 9,
      "b": 1,
      "tested": 100,
      "primes": 8,
      "obstructedBy11": 0,
      "digitSumMod3": 1
    },
    {
      "a": 1,
      "b": 6,
      "tested": 100,
      "primes": 7,
      "obstructedBy11": 0,
      "digitSumMod3": 2
    },
    {
      "a": 3,
      "b": 2,
      "tested": 100,
      "primes": 7,
      "obstructedBy11": 0,
      "digitSumMod3": 2
    },
    {
      "a": 3,
      "b": 7,
      "tested": 100,
      "primes": 7,
      "obstructedBy11": 0,
      "digitSumMod3": 1
    },
    {
      "a": 1,
      "b": 5,
      "tested": 100,
      "primes": 6,
      "obstructedBy11": 0,
      "digitSumMod3": 1
    },
    {
      "a": 3,
      "b": 1,
      "tested": 100,
      "primes": 6,
      "obstructedBy11": 0,
      "digitSumMod3": 1
    },
    {
      "a": 7,
      "b": 2,
      "tested": 100,
      "primes": 6,
      "obstructedBy11": 0,
      "digitSumMod3": 1
    },
    {
      "a": 7,
      "b": 5,
      "tested": 100,
      "primes": 6,
      "obstructedBy11": 0,
      "digitSumMod3": 1
    }
  ],
  "bottomClasses": [
    {
      "a": 9,
      "b": 0,
      "tested": 100,
      "primes": 0,
      "obstructedBy11": 0,
      "digitSumMod3": 0
    },
    {
      "a": 9,
      "b": 3,
      "tested": 100,
      "primes": 0,
      "obstructedBy11": 0,
      "digitSumMod3": 0
    },
    {
      "a": 9,
      "b": 4,
      "tested": 50,
      "primes": 0,
      "obstructedBy11": 50,
      "digitSumMod3": 1
    },
    {
      "a": 9,
      "b": 6,
      "tested": 100,
      "primes": 0,
      "obstructedBy11": 0,
      "digitSumMod3": 0
    },
    {
      "a": 9,
      "b": 9,
      "tested": 100,
      "primes": 0,
      "obstructedBy11": 0,
      "digitSumMod3": 0
    }
  ],
  "classesWith11Obstruction": 16,
  "classesWithZeroPrimes": 67,
  "examples": [
    {
      "a": 1,
      "b": 0,
      "k": 1,
      "digits": 3,
      "number": "101"
    },
    {
      "a": 1,
      "b": 3,
      "k": 1,
      "digits": 3,
      "number": "131"
    },
    {
      "a": 1,
      "b": 3,
      "k": 2,
      "digits": 5,
      "number": "10301"
    },
    {
      "a": 1,
      "b": 3,
      "k": 3,
      "digits": 7,
      "number": "1003001"
    },
    {
      "a": 1,
      "b": 5,
      "k": 1,
      "digits": 3,
      "number": "151"
    },
    {
      "a": 1,
      "b": 5,
      "k": 2,
      "digits": 5,
      "number": "10501"
    },
    {
      "a": 1,
      "b": 5,
      "k": 4,
      "digits": 9,
      "number": "100050001"
    },
    {
      "a": 1,
      "b": 6,
      "k": 2,
      "digits": 5,
      "number": "10601"
    },
    {
      "a": 1,
      "b": 6,
      "k": 4,
      "digits": 9,
      "number": "100060001"
    },
    {
      "a": 1,
      "b": 6,
      "k": 24,
      "digits": 49,
      "number": "100000000000000000000000600000… (49 digits)"
    },
    {
      "a": 1,
      "b": 8,
      "k": 1,
      "digits": 3,
      "number": "181"
    },
    {
      "a": 1,
      "b": 8,
      "k": 3,
      "digits": 7,
      "number": "1008001"
    }
  ]
}
```

## E-009 · Proth-type family N = c·2^n + 1: proven primes via the Lucas criterion (n <= 1500)

Runtime: 61437 ms

```json
{
  "rows": [
    {
      "c": 3,
      "cFactorisation": "3",
      "nRange": "8..1500",
      "tested": 1493,
      "millerRabinPasses": 15,
      "provenPrimes": 15,
      "examples": [
        {
          "n": 8,
          "digits": 3,
          "witness": "11"
        },
        {
          "n": 12,
          "digits": 5,
          "witness": "11"
        },
        {
          "n": 18,
          "digits": 6,
          "witness": "10"
        },
        {
          "n": 30,
          "digits": 10,
          "witness": "5"
        }
      ]
    },
    {
      "c": 5,
      "cFactorisation": "5",
      "nRange": "8..1500",
      "tested": 1493,
      "millerRabinPasses": 8,
      "provenPrimes": 8,
      "examples": [
        {
          "n": 13,
          "digits": 5,
          "witness": "3"
        },
        {
          "n": 15,
          "digits": 6,
          "witness": "3"
        },
        {
          "n": 25,
          "digits": 9,
          "witness": "3"
        },
        {
          "n": 39,
          "digits": 13,
          "witness": "3"
        }
      ]
    },
    {
      "c": 7,
      "cFactorisation": "7",
      "nRange": "8..1500",
      "tested": 1493,
      "millerRabinPasses": 16,
      "provenPrimes": 16,
      "examples": [
        {
          "n": 14,
          "digits": 6,
          "witness": "3"
        },
        {
          "n": 20,
          "digits": 7,
          "witness": "3"
        },
        {
          "n": 26,
          "digits": 9,
          "witness": "3"
        },
        {
          "n": 50,
          "digits": 16,
          "witness": "6"
        }
      ]
    },
    {
      "c": 11,
      "cFactorisation": "11",
      "nRange": "8..1500",
      "tested": 1493,
      "millerRabinPasses": 8,
      "provenPrimes": 8,
      "examples": [
        {
          "n": 19,
          "digits": 7,
          "witness": "3"
        },
        {
          "n": 21,
          "digits": 8,
          "witness": "3"
        },
        {
          "n": 43,
          "digits": 14,
          "witness": "3"
        },
        {
          "n": 81,
          "digits": 26,
          "witness": "5"
        }
      ]
    },
    {
      "c": 13,
      "cFactorisation": "13",
      "nRange": "8..1500",
      "tested": 1493,
      "millerRabinPasses": 9,
      "provenPrimes": 9,
      "examples": [
        {
          "n": 8,
          "digits": 4,
          "witness": "3"
        },
        {
          "n": 10,
          "digits": 5,
          "witness": "3"
        },
        {
          "n": 20,
          "digits": 8,
          "witness": "15"
        },
        {
          "n": 28,
          "digits": 10,
          "witness": "3"
        }
      ]
    },
    {
      "c": 15,
      "cFactorisation": "3 · 5",
      "nRange": "8..1500",
      "tested": 1493,
      "millerRabinPasses": 18,
      "provenPrimes": 18,
      "examples": [
        {
          "n": 9,
          "digits": 4,
          "witness": "17"
        },
        {
          "n": 10,
          "digits": 5,
          "witness": "7"
        },
        {
          "n": 12,
          "digits": 5,
          "witness": "17"
        },
        {
          "n": 27,
          "digits": 10,
          "witness": "31"
        }
      ]
    },
    {
      "c": 17,
      "cFactorisation": "17",
      "nRange": "8..1500",
      "tested": 1493,
      "millerRabinPasses": 9,
      "provenPrimes": 9,
      "examples": [
        {
          "n": 15,
          "digits": 6,
          "witness": "3"
        },
        {
          "n": 27,
          "digits": 10,
          "witness": "3"
        },
        {
          "n": 51,
          "digits": 17,
          "witness": "3"
        },
        {
          "n": 147,
          "digits": 46,
          "witness": "3"
        }
      ]
    },
    {
      "c": 21,
      "cFactorisation": "3 · 7",
      "nRange": "8..1500",
      "tested": 1493,
      "millerRabinPasses": 14,
      "provenPrimes": 14,
      "examples": [
        {
          "n": 9,
          "digits": 5,
          "witness": "11"
        },
        {
          "n": 12,
          "digits": 5,
          "witness": "5"
        },
        {
          "n": 16,
          "digits": 7,
          "witness": "5"
        },
        {
          "n": 17,
          "digits": 7,
          "witness": "20"
        }
      ]
    },
    {
      "c": 25,
      "cFactorisation": "5^2",
      "nRange": "8..1500",
      "tested": 1493,
      "millerRabinPasses": 17,
      "provenPrimes": 17,
      "examples": [
        {
          "n": 10,
          "digits": 5,
          "witness": "3"
        },
        {
          "n": 20,
          "digits": 8,
          "witness": "3"
        },
        {
          "n": 22,
          "digits": 9,
          "witness": "3"
        },
        {
          "n": 52,
          "digits": 18,
          "witness": "3"
        }
      ]
    },
    {
      "c": 27,
      "cFactorisation": "3^3",
      "nRange": "8..1500",
      "tested": 1493,
      "millerRabinPasses": 21,
      "provenPrimes": 21,
      "examples": [
        {
          "n": 16,
          "digits": 7,
          "witness": "5"
        },
        {
          "n": 19,
          "digits": 8,
          "witness": "7"
        },
        {
          "n": 20,
          "digits": 8,
          "witness": "5"
        },
        {
          "n": 22,
          "digits": 9,
          "witness": "7"
        }
      ]
    }
  ]
}
```

## E-010 · Mersenne primes 2^p - 1 for prime p <= 2000 (Lucas-Lehmer, deterministic)

Runtime: 10776 ms

```json
{
  "testedCount": 303,
  "exponents": [
    2,
    3,
    5,
    7,
    13,
    17,
    19,
    31,
    61,
    89,
    107,
    127,
    521,
    607,
    1279
  ],
  "largestDigits": 386
}
```

## E-011 · Sylvester-type recurrence: terms and partial factorisations

Runtime: 2888 ms

```json
{
  "terms": [
    {
      "k": 0,
      "termsShort": "2",
      "digits": 1,
      "factorisation": "2",
      "fullyFactored": true,
      "residuesMod6": []
    },
    {
      "k": 1,
      "termsShort": "3",
      "digits": 1,
      "factorisation": "3",
      "fullyFactored": true,
      "residuesMod6": [
        "3"
      ]
    },
    {
      "k": 2,
      "termsShort": "7",
      "digits": 1,
      "factorisation": "7",
      "fullyFactored": true,
      "residuesMod6": [
        "1"
      ]
    },
    {
      "k": 3,
      "termsShort": "43",
      "digits": 2,
      "factorisation": "43",
      "fullyFactored": true,
      "residuesMod6": [
        "1"
      ]
    },
    {
      "k": 4,
      "termsShort": "1807",
      "digits": 4,
      "factorisation": "13 · 139",
      "fullyFactored": true,
      "residuesMod6": [
        "1",
        "1"
      ]
    },
    {
      "k": 5,
      "termsShort": "3263443",
      "digits": 7,
      "factorisation": "3263443",
      "fullyFactored": true,
      "residuesMod6": [
        "1"
      ]
    },
    {
      "k": 6,
      "termsShort": "10650056950807",
      "digits": 14,
      "factorisation": "547 · 607 · 1033 · 31051",
      "fullyFactored": true,
      "residuesMod6": [
        "1",
        "1",
        "1",
        "1"
      ]
    },
    {
      "k": 7,
      "termsShort": "113423713055421844361000443",
      "digits": 27,
      "factorisation": "29881 · 67003 · 9119521 · 6212157481",
      "fullyFactored": true,
      "residuesMod6": [
        "1",
        "1",
        "1",
        "1"
      ]
    }
  ]
}
```

## E-012 · Base-2 Fermat and strong pseudoprimes below 10^6

Runtime: 3385 ms

```json
{
  "limit": 1000000,
  "fermatPseudoprimes": 245,
  "strongPseudoprimes": 46,
  "firstStrong": [
    2047,
    3277,
    4033,
    4681,
    8321,
    15841,
    29341,
    42799,
    49141,
    52633
  ]
}
```
