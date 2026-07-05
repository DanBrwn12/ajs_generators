export default function canIterate(object) {
    return object !== null && typeof object[Symbol.iterator] === 'function'
}