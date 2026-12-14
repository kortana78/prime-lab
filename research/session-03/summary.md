# PRIME LAB · research session 03

Generated: 2026-12-14T08:57:25.683Z
Hardware: Intel(R) Core(TM) i5-8250U CPU @ 1.60GHz · win32 10.0.26200 · Node v22.20.0

## E-016 · Combined N−1/N+1 certificate with an N^(2/3) threshold

Runtime: 16674 ms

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
