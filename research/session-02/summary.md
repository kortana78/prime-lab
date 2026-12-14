# PRIME LAB · research session 02

Generated: 2026-12-14T07:13:55.404Z
Hardware: Intel(R) Core(TM) i5-8250U CPU @ 1.60GHz · win32 10.0.26200 · Node v22.20.0

## E-013 · Primality certificates from N-1 and N+1 structure

Runtime: 295 ms

```json
{
  "theoremUsed": "If F- | N-1 and F+ | N+1 are certified orders and lcm(F-,F+) > N, then N is prime (PL-P-012). Pocklington and Lucas N+1 are recorded separately.",
  "structuredPrimeCount": 15,
  "structuredTested": 15,
  "structured": [
    {
      "family": "3·2^n+1",
      "n": 41,
      "N": "6597069766657",
      "bits": 43,
      "Fminus": "2199023255552",
      "Fplus": "14",
      "cofactorMinus": "3",
      "cofactorPlus": "471219269047",
      "LoverN": 2.333,
      "gWitness": "5",
      "hWitness": {
        "D": "-7",
        "h": [
          "228038773402",
          "3693268021649"
        ]
      },
      "pocklington": true,
      "lucasPlus": false,
      "combined": true,
      "proven": true,
      "ops": {
        "g": 348,
        "h": 246
      },
      "properFactor": null
    },
    {
      "family": "3·2^n+1",
      "n": 66,
      "N": "221360928884514619393",
      "bits": 68,
      "Fminus": "73786976294838206464",
      "Fplus": "58",
      "cofactorMinus": "3",
      "cofactorPlus": "3816567739388183093",
      "LoverN": 9.666,
      "gWitness": "5",
      "hWitness": {
        "D": "9",
        "h": [
          "102078708625699870141",
          "128783234808728553723"
        ]
      },
      "pocklington": true,
      "lucasPlus": false,
      "combined": true,
      "proven": true,
      "ops": {
        "g": 548,
        "h": 364
      },
      "properFactor": null
    },
    {
      "family": "3·2^n-1",
      "n": 43,
      "N": "26388279066623",
      "bits": 45,
      "Fminus": "22",
      "Fplus": "8796093022208",
      "cofactorMinus": "1199467230301",
      "cofactorPlus": "3",
      "LoverN": 3.666,
      "gWitness": "5",
      "hWitness": {
        "D": "9",
        "h": [
          "26388279066614",
          "80"
        ]
      },
      "pocklington": false,
      "lucasPlus": true,
      "combined": true,
      "proven": true,
      "ops": {
        "g": 754,
        "h": 272
      },
      "properFactor": null
    },
    {
      "family": "3·2^n-1",
      "n": 55,
      "N": "108086391056891903",
      "bits": 57,
      "Fminus": "1671766",
      "Fplus": "36028797018963968",
      "cofactorMinus": "64654019197",
      "cofactorPlus": "3",
      "LoverN": 278627.666,
      "gWitness": "5",
      "hWitness": {
        "D": "-11",
        "h": [
          "11",
          "120"
        ]
      },
      "pocklington": false,
      "lucasPlus": true,
      "combined": true,
      "proven": true,
      "ops": {
        "g": 1114,
        "h": 344
      },
      "properFactor": null
    },
    {
      "family": "3·2^n-1",
      "n": 64,
      "N": "55340232221128654847",
      "bits": 66,
      "Fminus": "622",
      "Fplus": "18446744073709551616",
      "cofactorMinus": "88971434439113593",
      "cofactorPlus": "3",
      "LoverN": 103.666,
      "gWitness": "5",
      "hWitness": {
        "D": "9",
        "h": [
          "55340232221128654838",
          "80"
        ]
      },
      "pocklington": false,
      "lucasPlus": true,
      "combined": true,
      "proven": true,
      "ops": {
        "g": 1115,
        "h": 398
      },
      "properFactor": null
    },
    {
      "family": "5·2^n+1",
      "n": 55,
      "N": "180143985094819841",
      "bits": 58,
      "Fminus": "36028797018963968",
      "Fplus": "6",
      "cofactorMinus": "5",
      "cofactorPlus": "30023997515803307",
      "LoverN": 0.599,
      "gWitness": "3",
      "hWitness": {
        "D": "9",
        "h": [
          "38839414828780318",
          "151497005677888677"
        ]
      },
      "pocklington": true,
      "lucasPlus": false,
      "combined": false,
      "proven": true,
      "ops": {
        "g": 234,
        "h": 302
      },
      "properFactor": null
    },
    {
      "family": "5·2^n+1",
      "n": 75,
      "N": "188894659314785808547841",
      "bits": 78,
      "Fminus": "37778931862957161709568",
      "Fplus": "294",
      "cofactorMinus": "5",
      "cofactorPlus": "642498841206754450843",
      "LoverN": 29.399,
      "gWitness": "3",
      "hWitness": {
        "D": "-19",
        "h": [
          "180433917130749164867090",
          "158678622026483113746451"
        ]
      },
      "pocklington": true,
      "lucasPlus": false,
      "combined": true,
      "proven": true,
      "ops": {
        "g": 314,
        "h": 435
      },
      "properFactor": null
    },
    {
      "family": "5·2^n+1",
      "n": 85,
      "N": "193428131138340667952988161",
      "bits": 88,
      "Fminus": "38685626227668133590597632",
      "Fplus": "402",
      "cofactorMinus": "5",
      "cofactorPlus": "481164505319255392917881",
      "LoverN": 40.199,
      "gWitness": "3",
      "hWitness": {
        "D": "9",
        "h": [
          "161355548491529976666355046",
          "15311011827854205152869122"
        ]
      },
      "pocklington": true,
      "lucasPlus": false,
      "combined": true,
      "proven": true,
      "ops": {
        "g": 354,
        "h": 478
      },
      "properFactor": null
    },
    {
      "family": "5·2^n-1",
      "n": 48,
      "N": "1407374883553279",
      "bits": 51,
      "Fminus": "6",
      "Fplus": "281474976710656",
      "cofactorMinus": "234562480592213",
      "cofactorPlus": "5",
      "LoverN": 0.6,
      "gWitness": "3",
      "hWitness": {
        "D": "25",
        "h": [
          "1407374883537704",
          "388751"
        ]
      },
      "pocklington": false,
      "lucasPlus": true,
      "combined": false,
      "proven": true,
      "ops": {
        "g": 463,
        "h": 306
      },
      "properFactor": null
    },
    {
      "family": "5·2^n-1",
      "n": 54,
      "N": "90071992547409919",
      "bits": 57,
      "Fminus": "246",
      "Fplus": "18014398509481984",
      "cofactorMinus": "366146311168333",
      "cofactorPlus": "5",
      "LoverN": 24.6,
      "gWitness": "6",
      "hWitness": {
        "D": "-11",
        "h": [
          "1309",
          "14279"
        ]
      },
      "pocklington": false,
      "lucasPlus": true,
      "combined": true,
      "proven": true,
      "ops": {
        "g": 1337,
        "h": 342
      },
      "properFactor": null
    },
    {
      "family": "5·2^n-1",
      "n": 72,
      "N": "23611832414348226068479",
      "bits": 75,
      "Fminus": "6",
      "Fplus": "4722366482869645213696",
      "cofactorMinus": "3935305402391371011413",
      "cofactorPlus": "5",
      "LoverN": 0.6,
      "gWitness": "6",
      "hWitness": {
        "D": "13",
        "h": [
          "23611832414348226066308",
          "28055"
        ]
      },
      "pocklington": false,
      "lucasPlus": true,
      "combined": false,
      "proven": true,
      "ops": {
        "g": 1673,
        "h": 450
      },
      "properFactor": null
    },
    {
      "family": "7·2^n+1",
      "n": 50,
      "N": "7881299347898369",
      "bits": 53,
      "Fminus": "1125899906842624",
      "Fplus": "18570",
      "cofactorMinus": "7",
      "cofactorPlus": "424410304141",
      "LoverN": 1326.428,
      "gWitness": "3",
      "hWitness": {
        "D": "9",
        "h": [
          "4997633053963654",
          "1238883679312461"
        ]
      },
      "pocklington": true,
      "lucasPlus": false,
      "combined": true,
      "proven": true,
      "ops": {
        "g": 218,
        "h": 342
      },
      "properFactor": null
    }
  ],
  "randomPartial": [
    {
      "i": 0,
      "N": "180236847049581450618547714882071145633",
      "bits": 128,
      "Fminus": "96",
      "Fplus": "2044078",
      "cofactorMinus": "1877467156766473443943205363354907767",
      "cofactorPlus": "88175131795157254575680436305303",
      "LoverN": 0,
      "gWitness": "5",
      "hWitness": {
        "D": "5",
        "h": [
          "63772025611412271588834927119757500665",
          "30423043502995148475835180026498907507"
        ]
      },
      "pocklington": false,
      "lucasPlus": false,
      "combined": false,
      "proven": false,
      "ops": {
        "g": 1620,
        "h": 440
      },
      "properFactor": null
    },
    {
      "i": 1,
      "N": "319316024970965210626535006659405180583",
      "bits": 128,
      "Fminus": "321827566",
      "Fplus": "24",
      "cofactorMinus": "992196004027091982004223363077",
      "cofactorPlus": "13304834373790217109438958610808549191",
      "LoverN": 0,
      "gWitness": "5",
      "hWitness": {
        "D": "5",
        "h": [
          "135352007829016930955871067821203460649",
          "250395414827042892043069615020472390345"
        ]
      },
      "pocklington": false,
      "lucasPlus": false,
      "combined": false,
      "proven": false,
      "ops": {
        "g": 2001,
        "h": 383
      },
      "properFactor": null
    },
    {
      "i": 2,
      "N": "281092183659050191182383419288743520001",
      "bits": 128,
      "Fminus": "1760000",
      "Fplus": "43134",
      "cofactorMinus": "159711467988096699535445124595877",
      "cofactorPlus": "6516719610030374905698136488355903",
      "LoverN": 0,
      "gWitness": "3",
      "hWitness": null,
      "pocklington": false,
      "lucasPlus": false,
      "combined": false,
      "proven": false,
      "ops": {
        "g": 1136,
        "h": 2516
      },
      "properFactor": null
    },
    {
      "i": 3,
      "N": "335954032274912697130111588983937609073",
      "bits": 128,
      "Fminus": "370672",
      "Fplus": "1074",
      "cofactorMinus": "906337765665905968430611400332201",
      "cofactorPlus": "312806361522265081126733323076292001",
      "LoverN": 0,
      "gWitness": "3",
      "hWitness": {
        "D": "-7",
        "h": [
          "79105509251878021981583764040324035006",
          "248062705032935918508354733264728338172"
        ]
      },
      "pocklington": false,
      "lucasPlus": false,
      "combined": false,
      "proven": false,
      "ops": {
        "g": 945,
        "h": 819
      },
      "properFactor": null
    },
    {
      "i": 4,
      "N": "273220092105930992085074043651181837147",
      "bits": 128,
      "Fminus": "187602",
      "Fplus": "833252",
      "cofactorMinus": "1456381553000133218649449598891173",
      "cofactorPlus": "327896113187764316299359669885199",
      "LoverN": 0,
      "gWitness": "5",
      "hWitness": {
        "D": "9",
        "h": [
          "198666356168936863174932415236526954527",
          "216707094231103882725735630109100918730"
        ]
      },
      "pocklington": false,
      "lucasPlus": false,
      "combined": false,
      "proven": false,
      "ops": {
        "g": 2240,
        "h": 1257
      },
      "properFactor": null
    },
    {
      "i": 5,
      "N": "230396465070005610754438552081822099867",
      "bits": 128,
      "Fminus": "2398566714",
      "Fplus": "53217164",
      "cofactorMinus": "96055891931303442058205161969",
      "cofactorPlus": "4329363832127649845347612888237",
      "LoverN": 0,
      "gWitness": "3",
      "hWitness": {
        "D": "-19",
        "h": [
          "118799632159482134091899133996248316754",
          "97958401475635647303395466526752254830"
        ]
      },
      "pocklington": false,
      "lucasPlus": false,
      "combined": false,
      "proven": false,
      "ops": {
        "g": 1558,
        "h": 1867
      },
      "properFactor": null
    },
    {
      "i": 6,
      "N": "329094728508586247744626398575693441041",
      "bits": 128,
      "Fminus": "3120",
      "Fplus": "332112214",
      "cofactorMinus": "105479079650187899918149486722978667",
      "cofactorPlus": "990914259204529730859661784603",
      "LoverN": 0,
      "gWitness": "7",
      "hWitness": {
        "D": "5",
        "h": [
          "47280280502140236889973701129253940838",
          "263246998428316018327984542501598244438"
        ]
      },
      "pocklington": false,
      "lucasPlus": false,
      "combined": false,
      "proven": false,
      "ops": {
        "g": 2753,
        "h": 506
      },
      "properFactor": null
    },
    {
      "i": 7,
      "N": "311776931320832669539915510069491650873",
      "bits": 128,
      "Fminus": "138808131208",
      "Fplus": "66",
      "cofactorMinus": "2246099912213672034813808759",
      "cofactorPlus": "4723892898800494993029022879840782589",
      "LoverN": 0,
      "gWitness": "3",
      "hWitness": null,
      "pocklington": false,
      "lucasPlus": false,
      "combined": false,
      "proven": false,
      "ops": {
        "g": 1293,
        "h": 1594
      },
      "properFactor": null
    }
  ],
  "compositeTested": 40,
  "falseCertificates": 0,
  "compositeSample": [
    {
      "N": "13894771740638185563",
      "proven": false,
      "factor": "3"
    },
    {
      "N": "10917544274689437961",
      "proven": false,
      "factor": "31"
    },
    {
      "N": "9554584164259471773",
      "proven": false,
      "factor": "3"
    },
    {
      "N": "16525290752526307601",
      "proven": false,
      "factor": null
    },
    {
      "N": "16745796213318398677",
      "proven": false,
      "factor": "11"
    },
    {
      "N": "17828786830300017679",
      "proven": false,
      "factor": "149"
    }
  ]
}
```

## E-014 · Fixed divisors and covering systems for centered palindromic triples P = a·10^(2k)+b·10^k+a

Runtime: 2663 ms

```json
{
  "definition": "P(a,b,k) = a y^2 + b y + a with y = 10^k, k >= 1",
  "primeSearchBound": 2000,
  "lengthsForCovering": [
    12,
    60,
    120,
    360
  ],
  "observedRange": "k = 1..100, three MR bases",
  "classes": 90,
  "algebraicallyReducible": 5,
  "provenBarrenClasses": 67,
  "provenByAlgebraicFactorisation": 5,
  "provenByFixedDivisor2or5": 47,
  "provenByCoveringArgument": 32,
  "observedZeroPrimeClasses": 67,
  "observedZeroExplainedByProof": 67,
  "unexplainedZeroCount": 0,
  "contradictionsObservedPrimeInProvenBarrenClass": 0,
  "allClasses": [
    {
      "a": 1,
      "b": 0,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [],
      "proven": false,
      "observedProbablePrimes": 1
    },
    {
      "a": 1,
      "b": 1,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 1,
      "b": 2,
      "algebraic": "(y+1)^2",
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [
        "algebraic:(y+1)^2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 1,
      "b": 3,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [],
      "proven": false,
      "observedProbablePrimes": 8
    },
    {
      "a": 1,
      "b": 4,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 1,
      "b": 5,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [],
      "proven": false,
      "observedProbablePrimes": 6
    },
    {
      "a": 1,
      "b": 6,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [],
      "proven": false,
      "observedProbablePrimes": 7
    },
    {
      "a": 1,
      "b": 7,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 1,
      "b": 8,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [],
      "proven": false,
      "observedProbablePrimes": 9
    },
    {
      "a": 1,
      "b": 9,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [],
      "proven": false,
      "observedProbablePrimes": 3
    },
    {
      "a": 2,
      "b": 0,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 1,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 2,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 3,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 4,
      "algebraic": "2(y+1)^2",
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "algebraic:2(y+1)^2",
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 5,
      "algebraic": "(y+2)(2y+1)",
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "algebraic:(y+2)(2y+1)",
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 6,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 7,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 8,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 9,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 3,
      "b": 0,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 3,
      "b": 1,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [],
      "proven": false,
      "observedProbablePrimes": 6
    },
    {
      "a": 3,
      "b": 2,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [],
      "proven": false,
      "observedProbablePrimes": 7
    },
    {
      "a": 3,
      "b": 3,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 3,
      "b": 4,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [],
      "proven": false,
      "observedProbablePrimes": 3
    },
    {
      "a": 3,
      "b": 5,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [],
      "proven": false,
      "observedProbablePrimes": 5
    },
    {
      "a": 3,
      "b": 6,
      "algebraic": "3(y+1)^2",
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "algebraic:3(y+1)^2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 3,
      "b": 7,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [],
      "proven": false,
      "observedProbablePrimes": 7
    },
    {
      "a": 3,
      "b": 8,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [],
      "proven": false,
      "observedProbablePrimes": 5
    },
    {
      "a": 3,
      "b": 9,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 0,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 1,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 2,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 3,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 4,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 5,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 6,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 7,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 8,
      "algebraic": "4(y+1)^2",
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "algebraic:4(y+1)^2",
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 9,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 0,
      "algebraic": null,
      "fixedPrimes": [
        5
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 1,
      "algebraic": null,
      "fixedPrimes": [
        5
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 2,
      "algebraic": null,
      "fixedPrimes": [
        3,
        5
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3",
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 3,
      "algebraic": null,
      "fixedPrimes": [
        5
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 4,
      "algebraic": null,
      "fixedPrimes": [
        5
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 5,
      "algebraic": null,
      "fixedPrimes": [
        3,
        5
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3",
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 6,
      "algebraic": null,
      "fixedPrimes": [
        5
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 7,
      "algebraic": null,
      "fixedPrimes": [
        5
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 8,
      "algebraic": null,
      "fixedPrimes": [
        3,
        5
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3",
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 9,
      "algebraic": null,
      "fixedPrimes": [
        5
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 0,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 1,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 2,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 3,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 4,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 5,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 6,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 7,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 8,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 9,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 7,
      "b": 0,
      "algebraic": null,
      "fixedPrimes": [
        7
      ],
      "coveringSets": {
        "12": [
          7
        ],
        "60": [
          7
        ],
        "120": [
          7
        ],
        "360": [
          7
        ]
      },
      "proofReasons": [
        "fixed:7"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 7,
      "b": 1,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 7,
      "b": 2,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [],
      "proven": false,
      "observedProbablePrimes": 6
    },
    {
      "a": 7,
      "b": 3,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [],
      "proven": false,
      "observedProbablePrimes": 2
    },
    {
      "a": 7,
      "b": 4,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 7,
      "b": 5,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [],
      "proven": false,
      "observedProbablePrimes": 6
    },
    {
      "a": 7,
      "b": 6,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [],
      "proven": false,
      "observedProbablePrimes": 6
    },
    {
      "a": 7,
      "b": 7,
      "algebraic": null,
      "fixedPrimes": [
        3,
        7
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3",
        "fixed:7"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 7,
      "b": 8,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [],
      "proven": false,
      "observedProbablePrimes": 3
    },
    {
      "a": 7,
      "b": 9,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [],
      "proven": false,
      "observedProbablePrimes": 4
    },
    {
      "a": 8,
      "b": 0,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 1,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 2,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 3,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 4,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 5,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 6,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 7,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 8,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 9,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 9,
      "b": 0,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 9,
      "b": 1,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [],
      "proven": false,
      "observedProbablePrimes": 8
    },
    {
      "a": 9,
      "b": 2,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [],
      "proven": false,
      "observedProbablePrimes": 5
    },
    {
      "a": 9,
      "b": 3,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 9,
      "b": 4,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {
        "12": [
          11,
          13,
          7
        ],
        "60": [
          11,
          13,
          7
        ],
        "120": [
          11,
          13,
          7
        ],
        "360": [
          11,
          13,
          7
        ]
      },
      "proofReasons": [
        "covering@12:{11,13,7}",
        "covering@60:{11,13,7}",
        "covering@120:{11,13,7}",
        "covering@360:{11,13,7}"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 9,
      "b": 5,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [],
      "proven": false,
      "observedProbablePrimes": 3
    },
    {
      "a": 9,
      "b": 6,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 9,
      "b": 7,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [],
      "proven": false,
      "observedProbablePrimes": 2
    },
    {
      "a": 9,
      "b": 8,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [],
      "proven": false,
      "observedProbablePrimes": 4
    },
    {
      "a": 9,
      "b": 9,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    }
  ],
  "interesting": [
    {
      "a": 1,
      "b": 1,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 1,
      "b": 2,
      "algebraic": "(y+1)^2",
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [
        "algebraic:(y+1)^2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 1,
      "b": 4,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 1,
      "b": 7,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 0,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 1,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 2,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 3,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 4,
      "algebraic": "2(y+1)^2",
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "algebraic:2(y+1)^2",
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 5,
      "algebraic": "(y+2)(2y+1)",
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "algebraic:(y+2)(2y+1)",
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 6,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 7,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 8,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 9,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 3,
      "b": 0,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 3,
      "b": 3,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 3,
      "b": 6,
      "algebraic": "3(y+1)^2",
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "algebraic:3(y+1)^2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 3,
      "b": 9,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 0,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 1,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 2,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 3,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 4,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 5,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 6,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 7,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 8,
      "algebraic": "4(y+1)^2",
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "algebraic:4(y+1)^2",
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 9,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 0,
      "algebraic": null,
      "fixedPrimes": [
        5
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 1,
      "algebraic": null,
      "fixedPrimes": [
        5
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 2,
      "algebraic": null,
      "fixedPrimes": [
        3,
        5
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3",
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 3,
      "algebraic": null,
      "fixedPrimes": [
        5
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 4,
      "algebraic": null,
      "fixedPrimes": [
        5
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 5,
      "algebraic": null,
      "fixedPrimes": [
        3,
        5
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3",
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 6,
      "algebraic": null,
      "fixedPrimes": [
        5
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 7,
      "algebraic": null,
      "fixedPrimes": [
        5
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 8,
      "algebraic": null,
      "fixedPrimes": [
        3,
        5
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3",
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 9,
      "algebraic": null,
      "fixedPrimes": [
        5
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 0,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 1,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 2,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 3,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 4,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 5,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 6,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 7,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 8,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 9,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 7,
      "b": 0,
      "algebraic": null,
      "fixedPrimes": [
        7
      ],
      "coveringSets": {
        "12": [
          7
        ],
        "60": [
          7
        ],
        "120": [
          7
        ],
        "360": [
          7
        ]
      },
      "proofReasons": [
        "fixed:7"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 7,
      "b": 1,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 7,
      "b": 4,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 7,
      "b": 7,
      "algebraic": null,
      "fixedPrimes": [
        3,
        7
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3",
        "fixed:7"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 0,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 1,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 2,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 3,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 4,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 5,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 6,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 7,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 8,
      "algebraic": null,
      "fixedPrimes": [
        2,
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:2",
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 9,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 9,
      "b": 0,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 9,
      "b": 3,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 9,
      "b": 4,
      "algebraic": null,
      "fixedPrimes": [],
      "coveringSets": {
        "12": [
          11,
          13,
          7
        ],
        "60": [
          11,
          13,
          7
        ],
        "120": [
          11,
          13,
          7
        ],
        "360": [
          11,
          13,
          7
        ]
      },
      "proofReasons": [
        "covering@12:{11,13,7}",
        "covering@60:{11,13,7}",
        "covering@120:{11,13,7}",
        "covering@360:{11,13,7}"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 9,
      "b": 6,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 9,
      "b": 9,
      "algebraic": null,
      "fixedPrimes": [
        3
      ],
      "coveringSets": {
        "12": [
          3
        ],
        "60": [
          3
        ],
        "120": [
          3
        ],
        "360": [
          3
        ]
      },
      "proofReasons": [
        "fixed:3"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    }
  ],
  "unexplainedZeroClasses": [
    {
      "a": 1,
      "b": 2,
      "algebraic": "(y+1)^2",
      "fixedPrimes": [],
      "coveringSets": {},
      "proofReasons": [
        "algebraic:(y+1)^2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 0,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 1,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 3,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 4,
      "algebraic": "2(y+1)^2",
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "algebraic:2(y+1)^2",
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 6,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 7,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 2,
      "b": 9,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 0,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 2,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 3,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 5,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 6,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 8,
      "algebraic": "4(y+1)^2",
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "algebraic:4(y+1)^2",
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 4,
      "b": 9,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 0,
      "algebraic": null,
      "fixedPrimes": [
        5
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 1,
      "algebraic": null,
      "fixedPrimes": [
        5
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 3,
      "algebraic": null,
      "fixedPrimes": [
        5
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 4,
      "algebraic": null,
      "fixedPrimes": [
        5
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 6,
      "algebraic": null,
      "fixedPrimes": [
        5
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 7,
      "algebraic": null,
      "fixedPrimes": [
        5
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 5,
      "b": 9,
      "algebraic": null,
      "fixedPrimes": [
        5
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:5"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 1,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 2,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 4,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 5,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 7,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 6,
      "b": 8,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 0,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 1,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 3,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 4,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 6,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 7,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    },
    {
      "a": 8,
      "b": 9,
      "algebraic": null,
      "fixedPrimes": [
        2
      ],
      "coveringSets": {},
      "proofReasons": [
        "fixed:2"
      ],
      "proven": true,
      "observedProbablePrimes": 0
    }
  ]
}
```

## E-015 · Euclid-Mullin sequence: an infinitely prime-producing process with uncontrolled growth

Runtime: 693 ms

```json
{
  "definition": "a_1 = 2; a_n = least prime factor of (a_1...a_{n-1}) + 1",
  "provenInfinite": "yes: the new term cannot divide the previous product, so it is a new prime (Euclid's argument)",
  "termsComputed": [
    {
      "index": 1,
      "term": "2",
      "productDigits": 1
    },
    {
      "index": 2,
      "term": "3",
      "productDigits": 1
    },
    {
      "index": 3,
      "term": "7",
      "productDigits": 1
    },
    {
      "index": 4,
      "term": "43",
      "productDigits": 2
    },
    {
      "index": 5,
      "term": "13",
      "productDigits": 4
    },
    {
      "index": 6,
      "term": "53",
      "productDigits": 5
    },
    {
      "index": 7,
      "term": "5",
      "productDigits": 7
    },
    {
      "index": 8,
      "term": "6221671",
      "productDigits": 7
    },
    {
      "index": 9,
      "term": "38709183810571",
      "productDigits": 14
    },
    {
      "index": 10,
      "term": "139",
      "productDigits": 28
    },
    {
      "index": 11,
      "term": "2801",
      "productDigits": 30
    },
    {
      "index": 12,
      "term": "11",
      "productDigits": 33
    },
    {
      "index": 13,
      "term": "17",
      "productDigits": 34
    },
    {
      "index": 14,
      "term": "5471",
      "productDigits": 36
    }
  ],
  "stoppedAt": 15,
  "searchBound": "10^7 by trial division; primality of a residual x below 10^14 by 12-base MR"
}
```
