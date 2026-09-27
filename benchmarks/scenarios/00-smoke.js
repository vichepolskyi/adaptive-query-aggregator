import http from 'k6/http';
import { check, sleep } from 'k6';
import { getTargetUrl } from '../config.js';

export const options = {
    vus: 10,
    duration: '10s',
};

export default function () {
    const res = http.get(getTargetUrl('adaptive'));
    check(res, { 'status is 200': (r) => r.status === 200 });
    sleep(0.1);
}