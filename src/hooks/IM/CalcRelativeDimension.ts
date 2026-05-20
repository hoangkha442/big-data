
import { MergeData } from "@pigdata/types/IMType";
import { Signal, signal } from "@preact/signals-react";

export function CalcRelativeDimension(numberOfApR: number, thisField: string[]
    , mapTitle: { [key: string]: string[] }, currAP: Signal<{ [key: string]: { xIndex: number, yIndex: number } }>,
    prefixT: string, resultAreaMergeData: { [key: string]: MergeData[] },) {
    let thisIndex = 0
    thisField.forEach((item) => {

        const tempTitle = prefixT.length > 0 ? prefixT + '-' + item : item
        const noInitTempTitle = tempTitle.replace('init-', '');
        const thisDimension = {
            xIndex: thisIndex % numberOfApR,
            yIndex: Math.floor(thisIndex / numberOfApR)
        }
        currAP.value[tempTitle] = thisDimension
        if (mapTitle[item].length > 0) {
            CalcRelativeDimension(numberOfApR, mapTitle[item], mapTitle, currAP, tempTitle, resultAreaMergeData)
            thisIndex++
        } else if (resultAreaMergeData[noInitTempTitle]) {
            thisIndex++
        }
    })
}