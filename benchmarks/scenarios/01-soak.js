import http from 'k6/http';
import { check } from 'k6';
import { getTargetUrl } from '../config.js';

export const options = {
    scenarios: {
        soak_test: {
            executor: 'constant-arrival-rate',
            rate: 2000,
            timeUnit: '1s',
            duration: '10m',
            preAllocatedVUs: 500,
            maxVUs: 1500,
        },
    },
    timeout: '2s'
};

export default function () {
    const res = http.get(getTargetUrl('adaptive'));
    check(res, { 'status is 200': (r) => r.status === 200 });
}