export const convertDuration = (time: string) => {
    if (parseFloat(time) < 1) {
        return Math.round(parseFloat(time) * 1000) + "μs"
    }
    else if (parseFloat(time) < 1000000) {
        return parseFloat(time) + "ms"
    }
    else {
        return Math.round(parseFloat(time) / 1000) + "s"
    }
}

export const convertTime = (time: string) => {
    let [datePart, timePart] = time.split(" ")
    let [year, month, day] = datePart.split("-")
    let date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day))
    let newMonth = date.toLocaleString('default', { month: 'short' });
    return newMonth + " " + day + " " + timePart
}

export const convertLatency = (time: string) => {
    if (parseFloat(time) > 0.001) {
        return parseFloat(time).toFixed(3) + "s"
    }
    else if (parseFloat(time) > 0.000001) {
        return Math.round(parseFloat(time) * 1000000) / 1000 + "ms"
    }
    else {
        return Math.round(parseFloat(time) * 1000000000) / 1000 + "μs"
    }
}