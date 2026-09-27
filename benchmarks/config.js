export const BASE_URL = 'http://localhost:3000/api';
export const TOTAL_USERS = 5000000;

export function getRandomUserId() {
    return Math.floor(Math.random() * TOTAL_USERS) + 1;
}

const endpoint = __ENV.TARGET || 'adaptive';
const route = __ENV.ROUTE || 'user';

export function getTargetUrl() {
    return `${BASE_URL}/${endpoint}/${route}/${getRandomUserId()}`;
}