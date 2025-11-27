
export default function getAuthToken() {
    const token = localStorage.getItem('token');
    if (!token) {
        return null;
    }

    const tokenDuration = getTokenDuration();

    if (tokenDuration < 0) {
        return 'EXPIRED';
    }

    return token;
}

export function getTokenDuration() {
    const storedExpDate = localStorage.getItem('expiration') as string;
    const expirationDate = new Date(storedExpDate) as Date;
    const now = new Date() as Date;
    const duration = now.getTime() - expirationDate.getTime();
    return duration;
}
export function tokenLoader() {
    return getAuthToken();
}