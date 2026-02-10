export function arrayDiff(a: number[], b: number[]): number[]
{
    return a.filter(item=>!b.includes(item))
}
console.log(arrayDiff([1,1,2,3,4,5], [2]))