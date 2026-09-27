import http from 'k6/http';
import { check } from 'k6';
import { getTargetUrl } from '../config.js';

export const options = {
    scenarios: {
        breakpoint: {
            executor: 'ramping-arrival-rate',
            startRate: 1000,
            timeUnit: '1s',
            preAllocatedVUs: 1000,
            maxVUs: 10000,
            stages: [
                { target: 2000, duration: '30s' },
                { target: 5000, duration: '30s' },
                { target: 10000, duration: '30s' },
                { target: 20000, duration: '30s' },
            ],
        },
    },
    timeout: '5s'
};

export default function () {
    const res = http.get(getTargetUrl('adaptive'));
    check(res, { 'status is 200': (r) => r.status === 200 });
}