export default function canIterate(object) {
    if(object !== null && typeof object[Symbol.iterator] === 'function') {
        return true
    } else {
        return false
    }
}