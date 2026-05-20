import { isArray } from "lodash";
import { Signal } from "@preact/signals-react";
import { Data, MergeData } from "@pigdata/types/IMType";

export const groupByField = (currentData: MergeData[], currentTag: string[], tagSelect: string[]) => {

    if (currentTag !== tagSelect) {
        const newData = [];
        const seenHostnames = {};

        currentData.forEach((item, index) => {
            if (isArray(item.Apps)) {
                if (item.Apps !== null && item.Apps.length) {
                    item.Apps.forEach((tag) => {
                        if (currentTag.includes(tag) && !seenHostnames[item.hostname]) {
                            newData.push(item);
                            seenHostnames[item.hostname] = true;
                        }
                    });
                }
            }
            else {
                if (currentTag.includes(item.Apps) && !seenHostnames[item.hostname]) {
                    newData.push(item);
                    seenHostnames[item.hostname] = true
                }
            }
        });

        return newData;
    }

    else {
        return currentData
    }

}

export const handleGroupByField = (currentTag: string[], currentCombineData: Data[], currentHostname: string,
    setIdZoom: (id: string) => void, tagSelect: string[], dataTrans: MergeData[], hostname: string,
    setTagSelect: (tags: string[]) => void, setDataTrans: (value: MergeData[]) => void, tempDataTrans: Signal<MergeData[]>, setFieldTrans: (value: any[]) => void) => {
    setIdZoom('')
    const columns = 8

    if (currentTag !== tagSelect || currentCombineData !== dataTrans || currentHostname !== hostname) {

        setTagSelect(currentTag)
        let groupByFieldData: any[] = []
        if (currentTag.length > 0) {
            groupByFieldData = groupByField(currentCombineData, currentTag, tagSelect)
        }
        else {
            groupByFieldData = currentCombineData
        }
        let combinedData = [];
        let combinedFieldValue = [];
        const newWidth = 130;
        groupByFieldData.forEach((child: any, i: number) => {
            const x = 20 + i % columns * newWidth * 1.15 + (i / columns) % 2 * 80
            const y = 40 + Math.floor(i / columns) * 140
            combinedData.push({ ...child, x, y, width: 300, height: 130 });
        });

        setDataTrans(combinedData)
        tempDataTrans.value = combinedData
        setFieldTrans(combinedFieldValue)
    }

}

export const handleFilterByHostName = (currentHostname: string, currentTag: string[], setHostname: (value: string) => void,
    setIdZoom: (id: string) => void, setInput: (value: string) => void, setIsZoom: (value: boolean) => void, mergeData: MergeData[],
    setDataTrans: (value: MergeData[]) => void, tempDataTrans: Signal<MergeData[]>) => {
    const columns = 8
    setHostname(currentHostname)

    setIdZoom('')
    setInput(currentHostname)
    if (currentHostname === 'all') {
        setIsZoom(false)
        const newData = {}

        if (currentTag.length > 0) {
            mergeData.forEach((item) => {
                if (item.Apps && item.Apps.length > 0) {
                    const containsAllTags = currentTag.every((tag) => item.Apps.includes(tag));

                    if (containsAllTags) {
                        if (!newData[item.hostname]) {
                            newData[item.hostname] = { hostname: item.hostname };
                        }
                        Object.assign(newData[item.hostname], item);
                    }
                }
            });
        }
        else {
            mergeData.forEach((item) => {
                if (!newData[item.hostname]) {
                    newData[item.hostname] = { hostname: item.hostname }
                }
                Object.assign(newData[item.hostname], item);
            })
        }

        const mergedArray: MergeData[] = Object.values(newData);

        let combinedData = [];
        const newWidth = 130;

        mergedArray.forEach((child, i) => {
            const x = 20 + i % columns * newWidth * 1 + (i / columns) % 2 + (i / columns) % 2 * 70
            const y = 40 + Math.floor(i / columns) * 120
            combinedData.push({ ...child, x, y, width: 300, height: 130 });
        });

        setDataTrans(combinedData)
        tempDataTrans.value = combinedData
        return combinedData

    }
    else {
        const newColumns = 12
        setIsZoom(true)
        const filterData = mergeData.filter((item) => item.hostname === currentHostname)
        const newData = {}

        if (currentTag.length > 0) {
            filterData.forEach((item) => {
                if (item.Apps && item.Apps.length > 0) {
                    const containsAllTags = currentTag.every((tag) => item.Apps.includes(tag));

                    if (containsAllTags) {
                        if (!newData[item.hostname]) {
                            newData[item.hostname] = { hostname: item.hostname };
                        }
                        Object.assign(newData[item.hostname], item);
                    }
                }
            });
        }
        else {
            filterData.forEach((item) => {
                if (!newData[item.hostname]) {
                    newData[item.hostname] = { hostname: item.hostname }
                }
                Object.assign(newData[item.hostname], item);
            })
        }
        const mergedArray: MergeData[] = Object.values(newData);
        let combinedData = [];
        const newWidth = 130;
        mergedArray.forEach((child, i) => {
            const x = 20 + i % newColumns * newWidth * 1.01 + (i / newColumns) % 2 + (i / newColumns) % 2 * 52
            const y = 40 + Math.floor(i / newColumns) * 120
            combinedData.push({ ...child, x, y, width: 300, height: 130 });
        });

        setDataTrans(combinedData)
        tempDataTrans.value = combinedData
        console.log(combinedData, 'data');

        return combinedData
    }
}