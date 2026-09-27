
## test run: 01-soak.js | route: /api/*/user | mode: minimal
date: 2026-09-26T19:17:42.088Z

### target: direct
```text


  █ TOTAL RESULTS 

    checks_total.......: 1200001 2000.089477/s
    checks_succeeded...: 100.00% 1200001 out of 1200001
    checks_failed......: 0.00%   0 out of 1200001

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=673.54µs min=-948723ns med=602.7µs  max=210.29ms p(90)=697.12µs p(95)=735.95µs
      { expected_response:true }...: avg=673.54µs min=-948723ns med=602.7µs  max=210.29ms p(90)=697.12µs p(95)=735.95µs
    http_req_failed................: 0.00%   0 out of 1200001
    http_reqs......................: 1200001 2000.089477/s

    EXECUTION
    iteration_duration.............: avg=756.46µs min=399.76µs  med=683.23µs max=210.45ms p(90)=787.22µs p(95)=836.07µs
    iterations.....................: 1200001 2000.089477/s
    vus............................: 2       min=0            max=91 
    vus_max........................: 500     min=500          max=500

    NETWORK
    data_received..................: 301 MB  501 kB/s
    data_sent......................: 111 MB  186 kB/s


```
---
### target: dataloader
```text


  █ TOTAL RESULTS 

    checks_total.......: 1200002 2000.086914/s
    checks_succeeded...: 100.00% 1200002 out of 1200002
    checks_failed......: 0.00%   0 out of 1200002

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=714.79µs min=-270346ns med=652.18µs max=167.55ms p(90)=743.19µs p(95)=776.05µs
      { expected_response:true }...: avg=714.79µs min=-270346ns med=652.18µs max=167.55ms p(90)=743.19µs p(95)=776.05µs
    http_req_failed................: 0.00%   0 out of 1200002
    http_reqs......................: 1200002 2000.086914/s

    EXECUTION
    iteration_duration.............: avg=795.14µs min=405.84µs  med=731.2µs  max=167.92ms p(90)=828.44µs p(95)=867.76µs
    iterations.....................: 1200002 2000.086914/s
    vus............................: 3       min=0            max=58 
    vus_max........................: 500     min=500          max=500

    NETWORK
    data_received..................: 301 MB  501 kB/s
    data_sent......................: 116 MB  194 kB/s


```
---
### target: bouncer
```text


  █ TOTAL RESULTS 

    checks_total.......: 1200002 2000.082928/s
    checks_succeeded...: 100.00% 1200002 out of 1200002
    checks_failed......: 0.00%   0 out of 1200002

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=733.43µs min=-613544ns med=703.71µs max=42.62ms p(90)=780.03µs p(95)=811.54µs
      { expected_response:true }...: avg=733.43µs min=-613544ns med=703.71µs max=42.62ms p(90)=780.03µs p(95)=811.54µs
    http_req_failed................: 0.00%   0 out of 1200002
    http_reqs......................: 1200002 2000.082928/s

    EXECUTION
    iteration_duration.............: avg=815.31µs min=437.38µs  med=782.53µs max=43.24ms p(90)=871.78µs p(95)=911.72µs
    iterations.....................: 1200002 2000.082928/s
    vus............................: 1       min=0            max=40 
    vus_max........................: 500     min=500          max=500

    NETWORK
    data_received..................: 301 MB  501 kB/s
    data_sent......................: 113 MB  188 kB/s


```
---
### target: adaptive
```text


  █ TOTAL RESULTS 

    checks_total.......: 1200001 2000.055269/s
    checks_succeeded...: 100.00% 1200001 out of 1200001
    checks_failed......: 0.00%   0 out of 1200001

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=11.91ms min=904.27µs med=11.89ms max=44.44ms p(90)=20.12ms p(95)=21.16ms
      { expected_response:true }...: avg=11.91ms min=904.27µs med=11.89ms max=44.44ms p(90)=20.12ms p(95)=21.16ms
    http_req_failed................: 0.00%   0 out of 1200001
    http_reqs......................: 1200001 2000.055269/s

    EXECUTION
    iteration_duration.............: avg=11.99ms min=1.1ms    med=11.97ms max=57.55ms p(90)=20.2ms  p(95)=21.24ms
    iterations.....................: 1200001 2000.055269/s
    vus............................: 20      min=3            max=47 
    vus_max........................: 500     min=500          max=500

    NETWORK
    data_received..................: 301 MB  501 kB/s
    data_sent......................: 114 MB  190 kB/s


```
---

## test run: 02-spike-adtech.js | route: /api/*/user | mode: minimal
date: 2026-09-26T19:59:17.687Z

### target: direct
```text


  █ TOTAL RESULTS 

    checks_total.......: 274999  5000.014149/s
    checks_succeeded...: 100.00% 274999 out of 274999
    checks_failed......: 0.00%   0 out of 274999

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=3.06ms min=23.16µs  med=639.52µs max=124.17ms p(90)=1.05ms p(95)=14.81ms
      { expected_response:true }...: avg=3.06ms min=23.16µs  med=639.52µs max=124.17ms p(90)=1.05ms p(95)=14.81ms
    http_req_failed................: 0.00%  0 out of 274999
    http_reqs......................: 274999 5000.014149/s

    EXECUTION
    iteration_duration.............: avg=3.14ms min=338.48µs med=714.22µs max=124.32ms p(90)=1.13ms p(95)=14.97ms
    iterations.....................: 274999 5000.014149/s
    vus............................: 0      min=0           max=463 
    vus_max........................: 1000   min=1000        max=1000

    NETWORK
    data_received..................: 69 MB  1.3 MB/s
    data_sent......................: 26 MB  464 kB/s


```
---
### target: dataloader
```text


  █ TOTAL RESULTS 

    checks_total.......: 271366  4933.782854/s
    checks_succeeded...: 100.00% 271366 out of 271366
    checks_failed......: 0.00%   0 out of 271366

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=82.52ms min=26.45µs med=965.88µs max=4.28s p(90)=203.87ms p(95)=217.97ms
      { expected_response:true }...: avg=82.52ms min=26.45µs med=965.88µs max=4.28s p(90)=203.87ms p(95)=217.97ms
    http_req_failed................: 0.00%  0 out of 271366
    http_reqs......................: 271366 4933.782854/s

    EXECUTION
    dropped_iterations.............: 3633   66.052612/s
    iteration_duration.............: avg=82.61ms min=409.6µs med=1.05ms   max=4.29s p(90)=203.95ms p(95)=218.04ms
    iterations.....................: 271366 4933.782854/s
    vus............................: 0      min=0           max=2203
    vus_max........................: 2227   min=1000        max=2227

    NETWORK
    data_received..................: 68 MB  1.2 MB/s
    data_sent......................: 26 MB  478 kB/s


```
---
### target: bouncer
```text


  █ TOTAL RESULTS 

    checks_total.......: 274999  4999.979249/s
    checks_succeeded...: 100.00% 274999 out of 274999
    checks_failed......: 0.00%   0 out of 274999

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=2.13ms min=13.92µs  med=771.35µs max=157.14ms p(90)=1.51ms p(95)=3.4ms 
      { expected_response:true }...: avg=2.13ms min=13.92µs  med=771.35µs max=157.14ms p(90)=1.51ms p(95)=3.4ms 
    http_req_failed................: 0.00%  0 out of 274999
    http_reqs......................: 274999 4999.979249/s

    EXECUTION
    iteration_duration.............: avg=2.21ms min=437.98µs med=845.28µs max=157.22ms p(90)=1.59ms p(95)=3.52ms
    iterations.....................: 274999 4999.979249/s
    vus............................: 0      min=0           max=436 
    vus_max........................: 1000   min=1000        max=1000

    NETWORK
    data_received..................: 69 MB  1.3 MB/s
    data_sent......................: 26 MB  469 kB/s


```
---
### target: adaptive
```text


  █ TOTAL RESULTS 

    checks_total.......: 274999  5000.053714/s
    checks_succeeded...: 100.00% 274999 out of 274999
    checks_failed......: 0.00%   0 out of 274999

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=7.56ms min=501.54µs med=6.79ms max=31.78ms p(90)=13.57ms p(95)=16.33ms
      { expected_response:true }...: avg=7.56ms min=501.54µs med=6.79ms max=31.78ms p(90)=13.57ms p(95)=16.33ms
    http_req_failed................: 0.00%  0 out of 274999
    http_reqs......................: 274999 5000.053714/s

    EXECUTION
    iteration_duration.............: avg=7.64ms min=981.56µs med=6.87ms max=41.45ms p(90)=13.66ms p(95)=16.42ms
    iterations.....................: 274999 5000.053714/s
    vus............................: 2      min=2           max=75  
    vus_max........................: 1000   min=1000        max=1000

    NETWORK
    data_received..................: 69 MB  1.3 MB/s
    data_sent......................: 26 MB  474 kB/s


```
---

## test run: 03-breakpoint.js | route: /api/*/user | mode: minimal
date: 2026-09-26T20:04:29.813Z

### target: direct
```text


  █ TOTAL RESULTS 

    checks_total.......: 623028 4721.696067/s
    checks_succeeded...: 99.35% 618996 out of 623028
    checks_failed......: 0.64%  4032 out of 623028

    ✗ status is 200
      ↳  99% — ✓ 618996 / ✗ 4032

    HTTP
    http_req_duration..............: avg=272.73ms min=0s      med=3.71ms  max=27.89s p(90)=410.4ms  p(95)=455.26ms
      { expected_response:true }...: avg=263.62ms min=26.63µs med=8.57ms  max=27.89s p(90)=410.29ms p(95)=454.83ms
    http_req_failed................: 0.64%  4032 out of 623028
    http_reqs......................: 623028 4721.696067/s

    EXECUTION
    dropped_iterations.............: 201397 1526.312498/s
    iteration_duration.............: avg=489.98ms min=336.4µs med=30.86ms max=39.06s p(90)=413.29ms p(95)=466.78ms
    iterations.....................: 623028 4721.696067/s
    vus............................: 0      min=0              max=10000
    vus_max........................: 10000  min=1000           max=10000

    NETWORK
    data_received..................: 155 MB 1.2 MB/s
    data_sent......................: 58 MB  436 kB/s


```
---
### target: dataloader
```text


  █ TOTAL RESULTS 

    checks_total.......: 596454 4018.703838/s
    checks_succeeded...: 99.21% 591753 out of 596454
    checks_failed......: 0.78%  4701 out of 596454

    ✗ status is 200
      ↳  99% — ✓ 591753 / ✗ 4701

    HTTP
    http_req_duration..............: avg=302.9ms  min=0s       med=150.07ms max=56.1s p(90)=471.69ms p(95)=511.9ms 
      { expected_response:true }...: avg=283.95ms min=23.5µs   med=152.25ms max=56.1s p(90)=471.43ms p(95)=510.97ms
    http_req_failed................: 0.78%  4701 out of 596454
    http_reqs......................: 596454 4018.703838/s

    EXECUTION
    dropped_iterations.............: 227988 1536.105468/s
    iteration_duration.............: avg=564.3ms  min=402.31µs med=157.03ms max=1m0s  p(90)=487.68ms p(95)=523.74ms
    iterations.....................: 596454 4018.703838/s
    vus............................: 25     min=0              max=10000
    vus_max........................: 10000  min=1000           max=10000

    NETWORK
    data_received..................: 148 MB 999 kB/s
    data_sent......................: 57 MB  386 kB/s


```
---
### target: bouncer
```text


  █ TOTAL RESULTS 

    checks_total.......: 668740 5120.157035/s
    checks_succeeded...: 99.64% 666385 out of 668740
    checks_failed......: 0.35%  2355 out of 668740

    ✗ status is 200
      ↳  99% — ✓ 666385 / ✗ 2355

    HTTP
    http_req_duration..............: avg=110.51ms min=0s       med=3.35ms max=27.01s p(90)=157.97ms p(95)=166.98ms
      { expected_response:true }...: avg=101.27ms min=24.33µs  med=3.42ms max=27.01s p(90)=157.92ms p(95)=166.88ms
    http_req_failed................: 0.35%  2355 out of 668740
    http_reqs......................: 668740 5120.157035/s

    EXECUTION
    dropped_iterations.............: 155758 1192.549301/s
    iteration_duration.............: avg=343.22ms min=406.82µs med=3.64ms max=33.93s p(90)=159.53ms p(95)=169.63ms
    iterations.....................: 668740 5120.157035/s
    vus............................: 164    min=1              max=10000
    vus_max........................: 10000  min=1000           max=10000

    NETWORK
    data_received..................: 167 MB 1.3 MB/s
    data_sent......................: 63 MB  479 kB/s


```
---
### target: adaptive
```text


  █ TOTAL RESULTS 

    checks_total.......: 824359  6868.553852/s
    checks_succeeded...: 100.00% 824359 out of 824359
    checks_failed......: 0.00%   0 out of 824359

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=5.57ms min=30.24µs  med=3.39ms max=61.85ms p(90)=12.89ms p(95)=16.51ms
      { expected_response:true }...: avg=5.57ms min=30.24µs  med=3.39ms max=61.85ms p(90)=12.89ms p(95)=16.51ms
    http_req_failed................: 0.00%  0 out of 824359
    http_reqs......................: 824359 6868.553852/s

    EXECUTION
    dropped_iterations.............: 113    0.941515/s
    iteration_duration.............: avg=5.65ms min=807.44µs med=3.46ms max=62.84ms p(90)=12.98ms p(95)=16.59ms
    iterations.....................: 824359 6868.553852/s
    vus............................: 377    min=3           max=377 
    vus_max........................: 1004   min=1000        max=1004

    NETWORK
    data_received..................: 207 MB 1.7 MB/s
    data_sent......................: 78 MB  651 kB/s


```
---

## test run: 01-soak.js | route: /api/*/payments | mode: minimal
date: 2026-09-26T20:14:54.839Z

### target: direct
```text


  █ TOTAL RESULTS 

    checks_total.......: 1200001 2000.059354/s
    checks_succeeded...: 100.00% 1200001 out of 1200001
    checks_failed......: 0.00%   0 out of 1200001

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=828.62µs min=-457333ns med=725.84µs max=223.19ms p(90)=844.46µs p(95)=945.45µs
      { expected_response:true }...: avg=828.62µs min=-457333ns med=725.84µs max=223.19ms p(90)=844.46µs p(95)=945.45µs
    http_req_failed................: 0.00%   0 out of 1200001
    http_reqs......................: 1200001 2000.059354/s

    EXECUTION
    iteration_duration.............: avg=910.81µs min=562.29µs  med=806.39µs max=223.35ms p(90)=936.12µs p(95)=1.03ms  
    iterations.....................: 1200001 2000.059354/s
    vus............................: 3       min=0            max=19 
    vus_max........................: 500     min=500          max=500

    NETWORK
    data_received..................: 648 MB  1.1 MB/s
    data_sent......................: 116 MB  194 kB/s


```
---
### target: dataloader
```text


  █ TOTAL RESULTS 

    checks_total.......: 1200001 2000.079189/s
    checks_succeeded...: 100.00% 1200001 out of 1200001
    checks_failed......: 0.00%   0 out of 1200001

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=820.44µs min=24.12µs med=730.08µs max=152.32ms p(90)=830.26µs p(95)=880.15µs
      { expected_response:true }...: avg=820.44µs min=24.12µs med=730.08µs max=152.32ms p(90)=830.26µs p(95)=880.15µs
    http_req_failed................: 0.00%   0 out of 1200001
    http_reqs......................: 1200001 2000.079189/s

    EXECUTION
    iteration_duration.............: avg=901.61µs min=559.1µs med=809.43µs max=152.44ms p(90)=917.57µs p(95)=974.63µs
    iterations.....................: 1200001 2000.079189/s
    vus............................: 2       min=0            max=5  
    vus_max........................: 500     min=500          max=500

    NETWORK
    data_received..................: 648 MB  1.1 MB/s
    data_sent......................: 121 MB  202 kB/s


```
---
### target: bouncer
```text


  █ TOTAL RESULTS 

    checks_total.......: 1200001 2000.079203/s
    checks_succeeded...: 100.00% 1200001 out of 1200001
    checks_failed......: 0.00%   0 out of 1200001

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=912.26µs min=20.62µs  med=825.45µs max=88.16ms p(90)=916.8µs p(95)=963.05µs
      { expected_response:true }...: avg=912.26µs min=20.62µs  med=825.45µs max=88.16ms p(90)=916.8µs p(95)=963.05µs
    http_req_failed................: 0.00%   0 out of 1200001
    http_reqs......................: 1200001 2000.079203/s

    EXECUTION
    iteration_duration.............: avg=993.89µs min=628.44µs med=905.08µs max=88.32ms p(90)=1ms     p(95)=1.05ms  
    iterations.....................: 1200001 2000.079203/s
    vus............................: 3       min=0            max=48 
    vus_max........................: 500     min=500          max=500

    NETWORK
    data_received..................: 648 MB  1.1 MB/s
    data_sent......................: 117 MB  196 kB/s


```
---
### target: adaptive
```text


  █ TOTAL RESULTS 

    checks_total.......: 1200002 2000.059349/s
    checks_succeeded...: 100.00% 1200002 out of 1200002
    checks_failed......: 0.00%   0 out of 1200002

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=10.27ms min=637.41µs med=10.39ms max=37.82ms p(90)=17.06ms p(95)=17.9ms 
      { expected_response:true }...: avg=10.27ms min=637.41µs med=10.39ms max=37.82ms p(90)=17.06ms p(95)=17.9ms 
    http_req_failed................: 0.00%   0 out of 1200002
    http_reqs......................: 1200002 2000.059349/s

    EXECUTION
    iteration_duration.............: avg=10.35ms min=1.35ms   med=10.48ms max=38.35ms p(90)=17.14ms p(95)=17.98ms
    iterations.....................: 1200002 2000.059349/s
    vus............................: 12      min=4            max=44 
    vus_max........................: 500     min=500          max=500

    NETWORK
    data_received..................: 649 MB  1.1 MB/s
    data_sent......................: 119 MB  198 kB/s


```
---

## test run: 02-spike-adtech.js | route: /api/*/payments | mode: minimal
date: 2026-09-26T20:56:30.681Z

### target: direct
```text


  █ TOTAL RESULTS 

    checks_total.......: 267056  4741.27391/s
    checks_succeeded...: 100.00% 267056 out of 267056
    checks_failed......: 0.00%   0 out of 267056

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=155.16ms min=20.1µs   med=131.12ms max=14.01s p(90)=276.33ms p(95)=287.71ms
      { expected_response:true }...: avg=155.16ms min=20.1µs   med=131.12ms max=14.01s p(90)=276.33ms p(95)=287.71ms
    http_req_failed................: 0.00%  0 out of 267056
    http_reqs......................: 267056 4741.27391/s

    EXECUTION
    dropped_iterations.............: 7943   141.018882/s
    iteration_duration.............: avg=183.02ms min=449.93µs med=132.37ms max=19.49s p(90)=276.84ms p(95)=289.8ms 
    iterations.....................: 267056 4741.27391/s
    vus............................: 21     min=1           max=3739
    vus_max........................: 3838   min=1000        max=3838

    NETWORK
    data_received..................: 144 MB 2.6 MB/s
    data_sent......................: 26 MB  459 kB/s


```
---
### target: dataloader
```text


  █ TOTAL RESULTS 

    checks_total.......: 262689 4217.909578/s
    checks_succeeded...: 99.91% 262470 out of 262689
    checks_failed......: 0.08%  219 out of 262689

    ✗ status is 200
      ↳  99% — ✓ 262470 / ✗ 219

    HTTP
    http_req_duration..............: avg=169.69ms min=27.67µs  med=4.92ms max=27.32s p(90)=267.47ms p(95)=284.56ms
      { expected_response:true }...: avg=158.15ms min=27.67µs  med=4.84ms max=13.94s p(90)=267.27ms p(95)=284.32ms
    http_req_failed................: 0.08%  219 out of 262689
    http_reqs......................: 262689 4217.909578/s

    EXECUTION
    dropped_iterations.............: 12310  197.65756/s
    iteration_duration.............: avg=271.04ms min=461.64µs med=5.81ms max=28.33s p(90)=268.99ms p(95)=286.76ms
    iterations.....................: 262689 4217.909578/s
    vus............................: 3      min=0             max=4999
    vus_max........................: 5000   min=1000          max=5000

    NETWORK
    data_received..................: 142 MB 2.3 MB/s
    data_sent......................: 27 MB  425 kB/s


```
---
### target: bouncer
```text


  █ TOTAL RESULTS 

    checks_total.......: 274311  4987.434764/s
    checks_succeeded...: 100.00% 274311 out of 274311
    checks_failed......: 0.00%   0 out of 274311

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=7.79ms min=18.64µs  med=1.15ms max=1.2s p(90)=7.71ms p(95)=47.07ms
      { expected_response:true }...: avg=7.79ms min=18.64µs  med=1.15ms max=1.2s p(90)=7.71ms p(95)=47.07ms
    http_req_failed................: 0.00%  0 out of 274311
    http_reqs......................: 274311 4987.434764/s

    EXECUTION
    dropped_iterations.............: 688    12.508996/s
    iteration_duration.............: avg=7.87ms min=558.31µs med=1.22ms max=1.2s p(90)=7.87ms p(95)=47.18ms
    iterations.....................: 274311 4987.434764/s
    vus............................: 0      min=0           max=1024
    vus_max........................: 1182   min=1000        max=1182

    NETWORK
    data_received..................: 148 MB 2.7 MB/s
    data_sent......................: 27 MB  488 kB/s


```
---
### target: adaptive
```text


  █ TOTAL RESULTS 

    checks_total.......: 274999  4999.96642/s
    checks_succeeded...: 100.00% 274999 out of 274999
    checks_failed......: 0.00%   0 out of 274999

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=4.14ms min=704.5µs  med=3.05ms max=35.3ms  p(90)=8.06ms p(95)=12.13ms
      { expected_response:true }...: avg=4.14ms min=704.5µs  med=3.05ms max=35.3ms  p(90)=8.06ms p(95)=12.13ms
    http_req_failed................: 0.00%  0 out of 274999
    http_reqs......................: 274999 4999.96642/s

    EXECUTION
    iteration_duration.............: avg=4.22ms min=983.07µs med=3.12ms max=35.38ms p(90)=8.18ms p(95)=12.23ms
    iterations.....................: 274999 4999.96642/s
    vus............................: 2      min=2           max=56  
    vus_max........................: 1000   min=1000        max=1000

    NETWORK
    data_received..................: 149 MB 2.7 MB/s
    data_sent......................: 27 MB  494 kB/s


```
---

## test run: 03-breakpoint.js | route: /api/*/payments | mode: minimal
date: 2026-09-26T21:01:51.540Z

### target: direct
```text


  █ TOTAL RESULTS 

    checks_total.......: 586228 3967.677998/s
    checks_succeeded...: 99.17% 581376 out of 586228
    checks_failed......: 0.82%  4852 out of 586228

    ✗ status is 200
      ↳  99% — ✓ 581376 / ✗ 4852

    HTTP
    http_req_duration..............: avg=332.01ms min=0s       med=157.75ms max=55.67s p(90)=495.67ms p(95)=526.73ms
      { expected_response:true }...: avg=309.93ms min=18.26µs  med=160.59ms max=55.67s p(90)=495.46ms p(95)=525.97ms
    http_req_failed................: 0.82%  4852 out of 586228
    http_reqs......................: 586228 3967.677998/s

    EXECUTION
    dropped_iterations.............: 238283 1612.734664/s
    iteration_duration.............: avg=609.52ms min=469.45µs med=167.02ms max=1m0s   p(90)=501.5ms  p(95)=540.4ms 
    iterations.....................: 586228 3967.677998/s
    vus............................: 300    min=0              max=10000
    vus_max........................: 10000  min=1000           max=10000

    NETWORK
    data_received..................: 314 MB 2.1 MB/s
    data_sent......................: 56 MB  381 kB/s


```
---
### target: dataloader
```text


  █ TOTAL RESULTS 

    checks_total.......: 574790 3886.286683/s
    checks_succeeded...: 99.08% 569522 out of 574790
    checks_failed......: 0.91%  5268 out of 574790

    ✗ status is 200
      ↳  99% — ✓ 569522 / ✗ 5268

    HTTP
    http_req_duration..............: avg=364.57ms min=0s       med=194.09ms max=56.31s p(90)=533.55ms p(95)=572.75ms
      { expected_response:true }...: avg=318.76ms min=49.92µs  med=195.68ms max=56.31s p(90)=532.86ms p(95)=572.31ms
    http_req_failed................: 0.91%  5268 out of 574790
    http_reqs......................: 574790 3886.286683/s

    EXECUTION
    dropped_iterations.............: 249678 1688.130076/s
    iteration_duration.............: avg=661.08ms min=450.63µs med=205.7ms  max=1m0s   p(90)=544.66ms p(95)=591.08ms
    iterations.....................: 574790 3886.286683/s
    vus............................: 320    min=0              max=10000
    vus_max........................: 10000  min=1000           max=10000

    NETWORK
    data_received..................: 308 MB 2.1 MB/s
    data_sent......................: 58 MB  389 kB/s


```
---
### target: bouncer
```text


  █ TOTAL RESULTS 

    checks_total.......: 637439 4757.521184/s
    checks_succeeded...: 99.39% 633597 out of 637439
    checks_failed......: 0.60%  3842 out of 637439

    ✗ status is 200
      ↳  99% — ✓ 633597 / ✗ 3842

    HTTP
    http_req_duration..............: avg=142.31ms min=0s       med=9.7ms   max=29.48s p(90)=176.8ms  p(95)=184.43ms
      { expected_response:true }...: avg=129.03ms min=14.04µs  med=10.23ms max=29.48s p(90)=176.77ms p(95)=184.3ms 
    http_req_failed................: 0.60%  3842 out of 637439
    http_reqs......................: 637439 4757.521184/s

    EXECUTION
    dropped_iterations.............: 187032 1395.911926/s
    iteration_duration.............: avg=403.81ms min=519.92µs med=11.63ms max=38.9s  p(90)=178.1ms  p(95)=186.72ms
    iterations.....................: 637439 4757.521184/s
    vus............................: 7      min=1              max=10000
    vus_max........................: 10000  min=1000           max=10000

    NETWORK
    data_received..................: 342 MB 2.6 MB/s
    data_sent......................: 62 MB  463 kB/s


```
---
### target: adaptive
```text


  █ TOTAL RESULTS 

    checks_total.......: 823471  6862.160624/s
    checks_succeeded...: 100.00% 823471 out of 823471
    checks_failed......: 0.00%   0 out of 823471

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=5.3ms  min=532.05µs med=3.48ms max=109.8ms  p(90)=8.8ms  p(95)=14.68ms
      { expected_response:true }...: avg=5.3ms  min=532.05µs med=3.48ms max=109.8ms  p(90)=8.8ms  p(95)=14.68ms
    http_req_failed................: 0.00%  0 out of 823471
    http_reqs......................: 823471 6862.160624/s

    EXECUTION
    dropped_iterations.............: 988    8.233216/s
    iteration_duration.............: avg=5.37ms min=963.7µs  med=3.55ms max=110.27ms p(90)=8.89ms p(95)=14.78ms
    iterations.....................: 823471 6862.160624/s
    vus............................: 120    min=4           max=915 
    vus_max........................: 1037   min=1000        max=1037

    NETWORK
    data_received..................: 445 MB 3.7 MB/s
    data_sent......................: 81 MB  678 kB/s


```
---

## test run: 01-soak.js | route: /api/*/stats | mode: minimal
date: 2026-09-26T21:12:35.017Z

### target: direct
```text


  █ TOTAL RESULTS 

    checks_total.......: 1200001 2000.056613/s
    checks_succeeded...: 100.00% 1200001 out of 1200001
    checks_failed......: 0.00%   0 out of 1200001

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=707.39µs min=-580599ns med=653.26µs max=104.46ms p(90)=747.66µs p(95)=790.2µs 
      { expected_response:true }...: avg=707.39µs min=-580599ns med=653.26µs max=104.46ms p(90)=747.66µs p(95)=790.2µs 
    http_req_failed................: 0.00%   0 out of 1200001
    http_reqs......................: 1200001 2000.056613/s

    EXECUTION
    iteration_duration.............: avg=788.88µs min=466.38µs  med=733.12µs max=104.66ms p(90)=834.7µs  p(95)=884.18µs
    iterations.....................: 1200001 2000.056613/s
    vus............................: 3       min=0            max=33 
    vus_max........................: 500     min=500          max=500

    NETWORK
    data_received..................: 268 MB  446 kB/s
    data_sent......................: 113 MB  188 kB/s


```
---
### target: dataloader
```text


  █ TOTAL RESULTS 

    checks_total.......: 1200002 2000.084025/s
    checks_succeeded...: 100.00% 1200002 out of 1200002
    checks_failed......: 0.00%   0 out of 1200002

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=792.98µs min=-981506ns med=720.76µs max=181.21ms p(90)=814.02µs p(95)=849.12µs
      { expected_response:true }...: avg=792.98µs min=-981506ns med=720.76µs max=181.21ms p(90)=814.02µs p(95)=849.12µs
    http_req_failed................: 0.00%   0 out of 1200002
    http_reqs......................: 1200002 2000.084025/s

    EXECUTION
    iteration_duration.............: avg=874.72µs min=550.98µs  med=801.15µs max=181.49ms p(90)=900.95µs p(95)=941.77µs
    iterations.....................: 1200002 2000.084025/s
    vus............................: 3       min=0            max=79 
    vus_max........................: 500     min=500          max=500

    NETWORK
    data_received..................: 268 MB  446 kB/s
    data_sent......................: 117 MB  196 kB/s


```
---
### target: bouncer
```text


  █ TOTAL RESULTS 

    checks_total.......: 1200002 2000.084275/s
    checks_succeeded...: 100.00% 1200002 out of 1200002
    checks_failed......: 0.00%   0 out of 1200002

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=797.71µs min=-867394ns med=756.14µs max=49.95ms p(90)=836.45µs p(95)=870.53µs
      { expected_response:true }...: avg=797.71µs min=-867394ns med=756.14µs max=49.95ms p(90)=836.45µs p(95)=870.53µs
    http_req_failed................: 0.00%   0 out of 1200002
    http_reqs......................: 1200002 2000.084275/s

    EXECUTION
    iteration_duration.............: avg=878.86µs min=535.86µs  med=834.94µs max=60.68ms p(90)=924.64µs p(95)=963.71µs
    iterations.....................: 1200002 2000.084275/s
    vus............................: 1       min=0            max=39 
    vus_max........................: 500     min=500          max=500

    NETWORK
    data_received..................: 268 MB  446 kB/s
    data_sent......................: 114 MB  190 kB/s


```
---
### target: adaptive
```text


  █ TOTAL RESULTS 

    checks_total.......: 1199999 2000.089502/s
    checks_succeeded...: 100.00% 1199999 out of 1199999
    checks_failed......: 0.00%   0 out of 1199999

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=12.47ms min=20.24µs med=12.36ms max=32.16ms p(90)=21.01ms p(95)=21.81ms
      { expected_response:true }...: avg=12.47ms min=20.24µs med=12.36ms max=32.16ms p(90)=21.01ms p(95)=21.81ms
    http_req_failed................: 0.00%   0 out of 1199999
    http_reqs......................: 1199999 2000.089502/s

    EXECUTION
    iteration_duration.............: avg=12.56ms min=1.41ms  med=12.45ms max=33.49ms p(90)=21.1ms  p(95)=21.9ms 
    iterations.....................: 1199999 2000.089502/s
    vus............................: 30      min=4            max=48 
    vus_max........................: 500     min=500          max=500

    NETWORK
    data_received..................: 268 MB  446 kB/s
    data_sent......................: 115 MB  192 kB/s


```
---

## test run: 02-spike-adtech.js | route: /api/*/stats | mode: minimal
date: 2026-09-26T21:54:10.774Z

### target: direct
```text


  █ TOTAL RESULTS 

    checks_total.......: 274999  4999.968601/s
    checks_succeeded...: 100.00% 274999 out of 274999
    checks_failed......: 0.00%   0 out of 274999

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=5.01ms min=29.83µs  med=700.96µs max=82.64ms p(90)=4.15ms p(95)=44.27ms
      { expected_response:true }...: avg=5.01ms min=29.83µs  med=700.96µs max=82.64ms p(90)=4.15ms p(95)=44.27ms
    http_req_failed................: 0.00%  0 out of 274999
    http_reqs......................: 274999 4999.968601/s

    EXECUTION
    iteration_duration.............: avg=5.09ms min=393.15µs med=774.78µs max=82.71ms p(90)=4.43ms p(95)=44.35ms
    iterations.....................: 274999 4999.968601/s
    vus............................: 1      min=0           max=564 
    vus_max........................: 1000   min=1000        max=1000

    NETWORK
    data_received..................: 61 MB  1.1 MB/s
    data_sent......................: 26 MB  469 kB/s


```
---
### target: dataloader
```text


  █ TOTAL RESULTS 

    checks_total.......: 269539  4900.409143/s
    checks_succeeded...: 100.00% 269539 out of 269539
    checks_failed......: 0.00%   0 out of 269539

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=97.35ms  min=22.34µs  med=1.16ms max=6.27s p(90)=221.94ms p(95)=241.58ms
      { expected_response:true }...: avg=97.35ms  min=22.34µs  med=1.16ms max=6.27s p(90)=221.94ms p(95)=241.58ms
    http_req_failed................: 0.00%  0 out of 269539
    http_reqs......................: 269539 4900.409143/s

    EXECUTION
    dropped_iterations.............: 5460   99.266651/s
    iteration_duration.............: avg=101.94ms min=481.73µs med=1.24ms max=6.27s p(90)=222.22ms p(95)=242.14ms
    iterations.....................: 269539 4900.409143/s
    vus............................: 0      min=0           max=2798
    vus_max........................: 2860   min=1000        max=2860

    NETWORK
    data_received..................: 60 MB  1.1 MB/s
    data_sent......................: 26 MB  479 kB/s


```
---
### target: bouncer
```text


  █ TOTAL RESULTS 

    checks_total.......: 273731  4977.05184/s
    checks_succeeded...: 100.00% 273731 out of 273731
    checks_failed......: 0.00%   0 out of 273731

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=6.74ms min=25.63µs  med=828.43µs max=638.82ms p(90)=2.07ms p(95)=30.64ms
      { expected_response:true }...: avg=6.74ms min=25.63µs  med=828.43µs max=638.82ms p(90)=2.07ms p(95)=30.64ms
    http_req_failed................: 0.00%  0 out of 273731
    http_reqs......................: 273731 4977.05184/s

    EXECUTION
    dropped_iterations.............: 1268   23.055122/s
    iteration_duration.............: avg=6.82ms min=499.71µs med=906.38µs max=639.08ms p(90)=2.17ms p(95)=30.74ms
    iterations.....................: 273731 4977.05184/s
    vus............................: 0      min=0           max=843 
    vus_max........................: 1270   min=1000        max=1270

    NETWORK
    data_received..................: 61 MB  1.1 MB/s
    data_sent......................: 26 MB  472 kB/s


```
---
### target: adaptive
```text


  █ TOTAL RESULTS 

    checks_total.......: 274999  4999.302949/s
    checks_succeeded...: 100.00% 274999 out of 274999
    checks_failed......: 0.00%   0 out of 274999

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=8.23ms min=634.49µs med=7.66ms max=30.33ms p(90)=14.37ms p(95)=17.18ms
      { expected_response:true }...: avg=8.23ms min=634.49µs med=7.66ms max=30.33ms p(90)=14.37ms p(95)=17.18ms
    http_req_failed................: 0.00%  0 out of 274999
    http_reqs......................: 274999 4999.302949/s

    EXECUTION
    iteration_duration.............: avg=8.31ms min=1.16ms   med=7.74ms max=34.74ms p(90)=14.47ms p(95)=17.28ms
    iterations.....................: 274999 4999.302949/s
    vus............................: 1      min=1           max=127 
    vus_max........................: 1000   min=1000        max=1000

    NETWORK
    data_received..................: 61 MB  1.1 MB/s
    data_sent......................: 26 MB  479 kB/s


```
---

## test run: 03-breakpoint.js | route: /api/*/stats | mode: minimal
date: 2026-09-26T21:59:22.901Z

### target: direct
```text


  █ TOTAL RESULTS 

    checks_total.......: 619367 4213.759672/s
    checks_succeeded...: 99.28% 614914 out of 619367
    checks_failed......: 0.71%  4453 out of 619367

    ✗ status is 200
      ↳  99% — ✓ 614914 / ✗ 4453

    HTTP
    http_req_duration..............: avg=272.86ms min=0s       med=2.22ms max=55.17s p(90)=411.86ms p(95)=457.95ms
      { expected_response:true }...: avg=256.59ms min=19.89µs  med=2.71ms max=55.17s p(90)=411.56ms p(95)=457.65ms
    http_req_failed................: 0.71%  4453 out of 619367
    http_reqs......................: 619367 4213.759672/s

    EXECUTION
    dropped_iterations.............: 205060 1395.091373/s
    iteration_duration.............: avg=504.62ms min=414.03µs med=7.04ms max=1m0s   p(90)=418.95ms p(95)=461.11ms
    iterations.....................: 619367 4213.759672/s
    vus............................: 11     min=0              max=10000
    vus_max........................: 10000  min=1000           max=10000

    NETWORK
    data_received..................: 137 MB 934 kB/s
    data_sent......................: 58 MB  393 kB/s


```
---
### target: dataloader
```text


  █ TOTAL RESULTS 

    checks_total.......: 591085 4110.105474/s
    checks_succeeded...: 99.23% 586569 out of 591085
    checks_failed......: 0.76%  4516 out of 591085

    ✗ status is 200
      ↳  99% — ✓ 586569 / ✗ 4516

    HTTP
    http_req_duration..............: avg=317.01ms min=-1403726ns med=169.88ms max=56.69s p(90)=494.23ms p(95)=542.61ms
      { expected_response:true }...: avg=300.1ms  min=-1403726ns med=171.89ms max=33.2s  p(90)=494.17ms p(95)=542.4ms 
    http_req_failed................: 0.76%  4516 out of 591085
    http_reqs......................: 591085 4110.105474/s

    EXECUTION
    dropped_iterations.............: 233392 1622.889663/s
    iteration_duration.............: avg=578.45ms min=479.77µs   med=175.3ms  max=1m0s   p(90)=501.28ms p(95)=548.17ms
    iterations.....................: 591085 4110.105474/s
    vus............................: 54     min=0              max=10000
    vus_max........................: 10000  min=1000           max=10000

    NETWORK
    data_received..................: 131 MB 910 kB/s
    data_sent......................: 57 MB  399 kB/s


```
---
### target: bouncer
```text


  █ TOTAL RESULTS 

    checks_total.......: 670379 5131.437023/s
    checks_succeeded...: 99.63% 667937 out of 670379
    checks_failed......: 0.36%  2442 out of 670379

    ✗ status is 200
      ↳  99% — ✓ 667937 / ✗ 2442

    HTTP
    http_req_duration..............: avg=103.53ms min=0s       med=3.87ms max=28.51s p(90)=159.44ms p(95)=167.08ms
      { expected_response:true }...: avg=96.61ms  min=25.35µs  med=3.93ms max=25.46s p(90)=159.37ms p(95)=166.96ms
    http_req_failed................: 0.36%  2442 out of 670379
    http_reqs......................: 670379 5131.437023/s

    EXECUTION
    dropped_iterations.............: 154042 1179.119307/s
    iteration_duration.............: avg=329.67ms min=463.57µs med=4.18ms max=30.43s p(90)=160.95ms p(95)=169.33ms
    iterations.....................: 670379 5131.437023/s
    vus............................: 239    min=0              max=10000
    vus_max........................: 10000  min=1000           max=10000

    NETWORK
    data_received..................: 149 MB 1.1 MB/s
    data_sent......................: 63 MB  485 kB/s


```
---
### target: adaptive
```text


  █ TOTAL RESULTS 

    checks_total.......: 824557  6871.315681/s
    checks_succeeded...: 100.00% 824557 out of 824557
    checks_failed......: 0.00%   0 out of 824557

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=6.04ms min=104.39µs med=4ms    max=45.18ms p(90)=13.67ms p(95)=17.07ms
      { expected_response:true }...: avg=6.04ms min=104.39µs med=4ms    max=45.18ms p(90)=13.67ms p(95)=17.07ms
    http_req_failed................: 0.00%  0 out of 824557
    http_reqs......................: 824557 6871.315681/s

    EXECUTION
    iteration_duration.............: avg=6.12ms min=991.02µs med=4.08ms max=46.14ms p(90)=13.76ms p(95)=17.17ms
    iterations.....................: 824557 6871.315681/s
    vus............................: 85     min=4           max=332 
    vus_max........................: 1000   min=1000        max=1000

    NETWORK
    data_received..................: 184 MB 1.5 MB/s
    data_sent......................: 79 MB  658 kB/s


```
---

## test run: 01-soak.js | route: /api/*/logs | mode: minimal
date: 2026-09-26T22:09:58.639Z

### target: direct
```text


  █ TOTAL RESULTS 

    checks_total.......: 1199999 2000.090311/s
    checks_succeeded...: 100.00% 1199999 out of 1199999
    checks_failed......: 0.00%   0 out of 1199999

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=3.58ms min=704.91µs med=3.34ms max=52.06ms p(90)=4.82ms p(95)=6.1ms 
      { expected_response:true }...: avg=3.58ms min=704.91µs med=3.34ms max=52.06ms p(90)=4.82ms p(95)=6.1ms 
    http_req_failed................: 0.00%   0 out of 1199999
    http_reqs......................: 1199999 2000.090311/s

    EXECUTION
    iteration_duration.............: avg=3.66ms min=1.84ms   med=3.42ms max=66.29ms p(90)=4.9ms  p(95)=6.19ms
    iterations.....................: 1199999 2000.090311/s
    vus............................: 8       min=4            max=53 
    vus_max........................: 500     min=500          max=500

    NETWORK
    data_received..................: 229 MB  382 kB/s
    data_sent......................: 111 MB  186 kB/s


```
---
### target: dataloader
```text


  █ TOTAL RESULTS 

    checks_total.......: 1200003 2000.094089/s
    checks_succeeded...: 100.00% 1200003 out of 1200003
    checks_failed......: 0.00%   0 out of 1200003

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=234.72µs min=25.6µs med=217.4µs  max=10.27ms p(90)=288.26µs p(95)=334.25µs
      { expected_response:true }...: avg=234.72µs min=25.6µs med=217.4µs  max=10.27ms p(90)=288.26µs p(95)=334.25µs
    http_req_failed................: 0.00%   0 out of 1200003
    http_reqs......................: 1200003 2000.094089/s

    EXECUTION
    iteration_duration.............: avg=317.76µs min=99.7µs med=298.11µs max=20.18ms p(90)=382.66µs p(95)=435.26µs
    iterations.....................: 1200003 2000.094089/s
    vus............................: 2       min=0            max=3  
    vus_max........................: 500     min=500          max=500

    NETWORK
    data_received..................: 263 MB  438 kB/s
    data_sent......................: 116 MB  194 kB/s


```
---
### target: bouncer
```text


  █ TOTAL RESULTS 

    checks_total.......: 1200000 2000.083134/s
    checks_succeeded...: 100.00% 1200000 out of 1200000
    checks_failed......: 0.00%   0 out of 1200000

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=3.63ms min=50.19µs med=3.33ms max=81.67ms p(90)=4.85ms p(95)=6.17ms
      { expected_response:true }...: avg=3.63ms min=50.19µs med=3.33ms max=81.67ms p(90)=4.85ms p(95)=6.17ms
    http_req_failed................: 0.00%   0 out of 1200000
    http_reqs......................: 1200000 2000.083134/s

    EXECUTION
    iteration_duration.............: avg=3.72ms min=1.92ms  med=3.41ms max=82.09ms p(90)=4.93ms p(95)=6.26ms
    iterations.....................: 1200000 2000.083134/s
    vus............................: 7       min=4            max=129
    vus_max........................: 500     min=500          max=500

    NETWORK
    data_received..................: 229 MB  382 kB/s
    data_sent......................: 113 MB  188 kB/s


```
---
### target: adaptive
```text


  █ TOTAL RESULTS 

    checks_total.......: 1200000 2000.073585/s
    checks_succeeded...: 100.00% 1200000 out of 1200000
    checks_failed......: 0.00%   0 out of 1200000

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=15.61ms min=745.99µs med=15.54ms max=39.45ms p(90)=25.58ms p(95)=26.7ms 
      { expected_response:true }...: avg=15.61ms min=745.99µs med=15.54ms max=39.45ms p(90)=25.58ms p(95)=26.7ms 
    http_req_failed................: 0.00%   0 out of 1200000
    http_reqs......................: 1200000 2000.073585/s

    EXECUTION
    iteration_duration.............: avg=15.69ms min=2.25ms   med=15.63ms max=39.53ms p(90)=25.66ms p(95)=26.78ms
    iterations.....................: 1200000 2000.073585/s
    vus............................: 45      min=5            max=70 
    vus_max........................: 500     min=500          max=500

    NETWORK
    data_received..................: 229 MB  382 kB/s
    data_sent......................: 114 MB  190 kB/s


```
---

## test run: 02-spike-adtech.js | route: /api/*/logs | mode: minimal
date: 2026-09-26T22:51:34.338Z

### target: direct
```text


  █ TOTAL RESULTS 

    checks_total.......: 274999  5000.02442/s
    checks_succeeded...: 100.00% 274999 out of 274999
    checks_failed......: 0.00%   0 out of 274999

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=5.95ms min=847.53µs med=3.79ms max=88.88ms p(90)=5.98ms p(95)=21.83ms
      { expected_response:true }...: avg=5.95ms min=847.53µs med=3.79ms max=88.88ms p(90)=5.98ms p(95)=21.83ms
    http_req_failed................: 0.00%  0 out of 274999
    http_reqs......................: 274999 5000.02442/s

    EXECUTION
    iteration_duration.............: avg=6.04ms min=1.82ms   med=3.87ms max=88.95ms p(90)=6.07ms p(95)=21.97ms
    iterations.....................: 274999 5000.02442/s
    vus............................: 0      min=0           max=313 
    vus_max........................: 1000   min=1000        max=1000

    NETWORK
    data_received..................: 53 MB  955 kB/s
    data_sent......................: 26 MB  464 kB/s


```
---
### target: dataloader
```text


  █ TOTAL RESULTS 

    checks_total.......: 274999  5000.06962/s
    checks_succeeded...: 100.00% 274999 out of 274999
    checks_failed......: 0.00%   0 out of 274999

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=213.11µs min=-971893ns med=194.19µs max=10.11ms p(90)=254.75µs p(95)=291.67µs
      { expected_response:true }...: avg=213.11µs min=-971893ns med=194.19µs max=10.11ms p(90)=254.75µs p(95)=291.67µs
    http_req_failed................: 0.00%  0 out of 274999
    http_reqs......................: 274999 5000.06962/s

    EXECUTION
    iteration_duration.............: avg=293.65µs min=68.57µs   med=270.49µs max=27.69ms p(90)=343.53µs p(95)=389.83µs
    iterations.....................: 274999 5000.06962/s
    vus............................: 1      min=0           max=7   
    vus_max........................: 1000   min=1000        max=1000

    NETWORK
    data_received..................: 60 MB  1.1 MB/s
    data_sent......................: 27 MB  484 kB/s


```
---
### target: bouncer
```text


  █ TOTAL RESULTS 

    checks_total.......: 207684  3775.597593/s
    checks_succeeded...: 100.00% 207684 out of 207684
    checks_failed......: 0.00%   0 out of 207684

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=556.09ms min=1.84ms med=316.28ms max=5.21s p(90)=1.41s p(95)=1.51s
      { expected_response:true }...: avg=556.09ms min=1.84ms med=316.28ms max=5.21s p(90)=1.41s p(95)=1.51s
    http_req_failed................: 0.00%  0 out of 207684
    http_reqs......................: 207684 3775.597593/s

    EXECUTION
    dropped_iterations.............: 67315  1223.755089/s
    iteration_duration.............: avg=556.19ms min=1.94ms med=316.36ms max=5.21s p(90)=1.41s p(95)=1.51s
    iterations.....................: 207684 3775.597593/s
    vus............................: 0      min=0           max=5000
    vus_max........................: 5000   min=1000        max=5000

    NETWORK
    data_received..................: 40 MB  721 kB/s
    data_sent......................: 20 MB  354 kB/s


```
---
### target: adaptive
```text


  █ TOTAL RESULTS 

    checks_total.......: 274999  4999.608908/s
    checks_succeeded...: 100.00% 274999 out of 274999
    checks_failed......: 0.00%   0 out of 274999

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=14.11ms min=2.26ms med=13.86ms max=39.39ms p(90)=21.76ms p(95)=23.64ms
      { expected_response:true }...: avg=14.11ms min=2.26ms med=13.86ms max=39.39ms p(90)=21.76ms p(95)=23.64ms
    http_req_failed................: 0.00%  0 out of 274999
    http_reqs......................: 274999 4999.608908/s

    EXECUTION
    iteration_duration.............: avg=14.19ms min=2.37ms med=13.93ms max=42.54ms p(90)=21.83ms p(95)=23.73ms
    iterations.....................: 274999 4999.608908/s
    vus............................: 1      min=1           max=315 
    vus_max........................: 1000   min=1000        max=1000

    NETWORK
    data_received..................: 53 MB  955 kB/s
    data_sent......................: 26 MB  474 kB/s


```
---

## test run: 03-breakpoint.js | route: /api/*/logs | mode: minimal
date: 2026-09-26T22:56:46.498Z

### target: direct
```text


  █ TOTAL RESULTS 

    checks_total.......: 633936 4818.32914/s
    checks_succeeded...: 99.80% 632689 out of 633936
    checks_failed......: 0.19%  1247 out of 633936

    ✗ status is 200
      ↳  99% — ✓ 632689 / ✗ 1247

    HTTP
    http_req_duration..............: avg=342.12ms min=0s       med=12.5ms  max=27.63s p(90)=760.23ms p(95)=817.94ms
      { expected_response:true }...: avg=337.76ms min=538.69µs med=13.75ms max=27.63s p(90)=760.06ms p(95)=817.73ms
    http_req_failed................: 0.19%  1247 out of 633936
    http_reqs......................: 633936 4818.32914/s

    EXECUTION
    dropped_iterations.............: 190513 1448.02368/s
    iteration_duration.............: avg=443.97ms min=1.92ms   med=16.75ms max=38.78s p(90)=762.74ms p(95)=819.76ms
    iterations.....................: 633936 4818.32914/s
    vus............................: 10     min=2              max=10000
    vus_max........................: 10000  min=1000           max=10000

    NETWORK
    data_received..................: 121 MB 919 kB/s
    data_sent......................: 59 MB  446 kB/s


```
---
### target: dataloader
```text


  █ TOTAL RESULTS 

    checks_total.......: 824494  6871.056596/s
    checks_succeeded...: 100.00% 824494 out of 824494
    checks_failed......: 0.00%   0 out of 824494

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=237.87µs min=-1421995ns med=196.92µs max=13.18ms p(90)=289.65µs p(95)=351.71µs
      { expected_response:true }...: avg=237.87µs min=-1421995ns med=196.92µs max=13.18ms p(90)=289.65µs p(95)=351.71µs
    http_req_failed................: 0.00%  0 out of 824494
    http_reqs......................: 824494 6871.056596/s

    EXECUTION
    iteration_duration.............: avg=314.28µs min=55.82µs    med=272.27µs max=19.05ms p(90)=372.3µs  p(95)=439.94µs
    iterations.....................: 824494 6871.056596/s
    vus............................: 6      min=0           max=29  
    vus_max........................: 1000   min=1000        max=1000

    NETWORK
    data_received..................: 181 MB 1.5 MB/s
    data_sent......................: 80 MB  665 kB/s


```
---
### target: bouncer
```text


  █ TOTAL RESULTS 

    checks_total.......: 515276  4236.379265/s
    checks_succeeded...: 100.00% 515276 out of 515276
    checks_failed......: 0.00%   0 out of 515276

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=820.78ms min=917.53µs med=658.62ms max=4.17s p(90)=1.67s p(95)=1.71s
      { expected_response:true }...: avg=820.78ms min=917.53µs med=658.62ms max=4.17s p(90)=1.67s p(95)=1.71s
    http_req_failed................: 0.00%  0 out of 515276
    http_reqs......................: 515276 4236.379265/s

    EXECUTION
    dropped_iterations.............: 309240 2542.439244/s
    iteration_duration.............: avg=821.14ms min=2ms      med=658.72ms max=4.41s p(90)=1.67s p(95)=1.71s
    iterations.....................: 515276 4236.379265/s
    vus............................: 4156   min=2           max=10000
    vus_max........................: 10000  min=1000        max=10000

    NETWORK
    data_received..................: 98 MB  809 kB/s
    data_sent......................: 48 MB  397 kB/s


```
---
### target: adaptive
```text


  █ TOTAL RESULTS 

    checks_total.......: 824182  6867.513316/s
    checks_succeeded...: 100.00% 824182 out of 824182
    checks_failed......: 0.00%   0 out of 824182

    ✓ status is 200

    HTTP
    http_req_duration..............: avg=11.55ms min=2.04ms med=9.87ms max=73.87ms p(90)=20.28ms p(95)=23.28ms
      { expected_response:true }...: avg=11.55ms min=2.04ms med=9.87ms max=73.87ms p(90)=20.28ms p(95)=23.28ms
    http_req_failed................: 0.00%  0 out of 824182
    http_reqs......................: 824182 6867.513316/s

    EXECUTION
    dropped_iterations.............: 35     0.291638/s
    iteration_duration.............: avg=11.63ms min=2.29ms med=9.95ms max=73.93ms p(90)=20.36ms p(95)=23.37ms
    iterations.....................: 824182 6867.513316/s
    vus............................: 105    min=3           max=304 
    vus_max........................: 1011   min=1000        max=1011

    NETWORK
    data_received..................: 157 MB 1.3 MB/s
    data_sent......................: 78 MB  651 kB/s


```
---
