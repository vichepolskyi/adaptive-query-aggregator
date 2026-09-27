import http from 'k6/http';
import { check } from 'k6';
import { getTargetUrl } from '../config.js';

export const options = {
    scenarios: {
        spike: {
            executor: 'ramping-arrival-rate',
            startRate: 1000,
            timeUnit: '1s',
            preAllocatedVUs: 1000,
            maxVUs: 5000,
            stages: [
                { target: 2000, duration: '10s' },
                { target: 8000, duration: '20s' },
                { target: 8000, duration: '15s' },
                { target: 0, duration: '10s' },
            ],
        },
    },
    timeout: '2s'
};

export default function () {
    const res = http.get(getTargetUrl('adaptive'));
    check(res, { 'status is 200': (r) => r.status === 200 });
}