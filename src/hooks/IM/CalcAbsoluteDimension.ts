
import { Signal, signal } from "@preact/signals-react";
import { MergeData, FieldData } from "../List";

export function CalcAbsoluteDimension(currAP: Signal<{ [key: string]: { xIndex: number, yIndex: number } }>, resultAreaMergeData: { [key: string]: MergeData[] },
    latestDataTrans: Signal<MergeData[]>, latestFieldTrans: Signal<FieldData[]>,
    thisField: string[], mapTitle: { [key: string]: string[] }, prefixT: string,
    nextXPosition: Signal<number>, nextYPosition: Signal<number>, numberOfApR: number) {

    // console.log('thisField', thisField)
    const originalYPositon = nextYPosition.value + 30;
    let calculatedHeightFieldAbove = 0;
    let currentCalculateHeightField = 0;
    let currentCalculateXPosition = nextXPosition.value;
    const originalXPosition = nextXPosition.value;
    thisField.forEach((item, index) => {
        const calculateNextXPosition = signal<number>(currentCalculateXPosition);
        const tempTitle = prefixT.length > 0 ? prefixT + '-' + item : item
        console.log('item', item, currAP.value[tempTitle].xIndex)
        const thisTitle = mapTitle[item]
        if (currAP.value[tempTitle].xIndex === 0) {
            calculateNextXPosition.value = originalXPosition
        }
        let thisXFPostion = calculateNextXPosition.value
        thisXFPostion = thisXFPostion + 30;
        calculateNextXPosition.value = thisXFPostion
        if (currAP.value[tempTitle].xIndex === 0) {
            calculatedHeightFieldAbove = currentCalculateHeightField + calculatedHeightFieldAbove;
        }
        const layerMaxHeight = signal<number>(originalYPositon + calculatedHeightFieldAbove);

        let yFPosition = 0
        yFPosition = yFPosition + originalYPositon + calculatedHeightFieldAbove

        if (mapTitle[item].length === 0) {
            const noInitTempTitle = tempTitle.replace('init-', '');
            if (resultAreaMergeData[noInitTempTitle]) {

                let yPosition = 30 + yFPosition;

                const xPosition = calculateNextXPosition.value;
                const colXP = Math.floor(resultAreaMergeData[noInitTempTitle].length / numberOfApR)
                calculateNextXPosition.value = xPosition + 37.09 + 0.01 / 6 + (resultAreaMergeData[noInitTempTitle].length < 3 ?
                    resultAreaMergeData[noInitTempTitle].length * (62.18 + 0.01 / 3) : 186.55) + (colXP < 2 ? (0) : (31.09 + 0.01 / 6))


                layerMaxHeight.value = yPosition + Math.floor((resultAreaMergeData[noInitTempTitle].length - 1) / numberOfApR) * 54 + 20
                const tempArr = resultAreaMergeData[noInitTempTitle].map((item, index) => {
                    const col = Math.floor(index / numberOfApR)
                    const thisXPosition = xPosition + (index % numberOfApR) * (62.18 + 0.01 / 3) + (31.09 + 0.01 / 6) * (col % 2) + 20
                    const thisYPosition = yPosition + col * 54 + 10


                    if (thisYPosition + 30 > currentCalculateHeightField) {
                        currentCalculateHeightField = thisYPosition + 30;
                    }

                    return {
                        ...item,
                        x: thisXPosition,
                        y: thisYPosition,
                    }
                })
                latestDataTrans.value = latestDataTrans.value.concat(tempArr);
            }
        } else {

            CalcAbsoluteDimension(currAP, resultAreaMergeData, latestDataTrans, latestFieldTrans, thisTitle, mapTitle, tempTitle, calculateNextXPosition, layerMaxHeight, numberOfApR)
        }
        if (tempTitle !== 'init') {
            const splitTempTitle = tempTitle.split('-');
            const noInitTempTitle = tempTitle.replace('init-', '');
            // let titleMap = ''

            if (resultAreaMergeData[noInitTempTitle]) {
                const calculatedMaxHeight = layerMaxHeight.value + 40
                // console.log('calculatedMaxH', calculatedMaxHeight)
                if (calculatedMaxHeight > currentCalculateHeightField) {
                    currentCalculateHeightField = calculatedMaxHeight
                }
                const calculateXValue = calculateNextXPosition.value;
                if (calculateXValue > currentCalculateXPosition) {
                    currentCalculateXPosition = calculateXValue
                }
                const currentArea: FieldData = {
                    item: item,
                    x: thisXFPostion,
                    y: yFPosition,
                    width: calculateNextXPosition.value - thisXFPostion,
                    height: calculatedMaxHeight - yFPosition,
                    key: tempTitle,
                    layer: splitTempTitle.length - 1
                }
                latestFieldTrans.value.push(currentArea)
            }
        }
    })
    nextYPosition.value = currentCalculateHeightField
    const tempNextXPosition = currentCalculateXPosition;
    nextXPosition.value = tempNextXPosition + 30
}