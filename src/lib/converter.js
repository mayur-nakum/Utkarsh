export const totalLecturesAndTime = (lectures) => {
    const totalLectures = lectures.length
    const totalDuration = lectures.reduce((sum, item) => sum + item.duration, 0)

    const hours = Math.floor(totalDuration / 3600)
    const minutes = Math.floor((totalDuration % 3600) / 60)

    return (`
        ${totalLectures} 
        ${totalLectures > 1 ? 'lectures' : 'lecture'} • 
        ${hours ? `${hours}hr` : ''} ${minutes}min
    `)
}

export const lectureTime = (duration) => {
    const hours = Math.floor(duration / 3600)
    const minutes = Math.floor((duration % 3600) / 60)
    const seconds = String(duration % 60).padStart(2, 0)

    return `${hours ? `${hours}:` : ''} ${minutes}:${seconds}`
}

export const avgRating = (ratings) => (
    ratings.reduce((sum, r) => sum + r.rating, 0) / (ratings.length || 1)
)

export const allLecturesAndTime = (units) => {
    let allLectures = 0;
    let totalDuration = 0;
    units.map((unit) => {
        allLectures += unit.lectures.length
        totalDuration += unit.lectures.reduce((sum, item) => sum + item.duration, 0)
    })

    const hours = Math.floor(totalDuration / 3600)
    const minutes = Math.floor((totalDuration % 3600) / 60)

    return (`
        ${allLectures} 
        ${allLectures > 1 ? 'lectures' : 'lecture'} • 
        ${hours ? `${hours}hr` : ''} ${minutes}min
    `)
}

export const formatDate = (date) => (
    new Date(date).toLocaleDateString("en-US", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    })
)
    