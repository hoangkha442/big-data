export const getColor = (cpu: number) => {
    return (cpu > 0 && cpu < 40) ? "#9BCB3C" : (cpu < 80 ? "#cbcb3c" : "#cb543c")
}

export const getBorderColor = (cpu: number) => {
    return (cpu > 0 && cpu < 40) ? "#CFE8A9" : (cpu < 80 ? "#e6e8a9" : "#e8c5a9")

}