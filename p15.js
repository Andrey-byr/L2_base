function howManyTimes(time1, time2) {
    const start = new Date(time1);
    const end = new Date(time2);
    let totalStrikes = 0;
    const h12 = (date) => {return  date.getHours()% 12 || 12;}
    let current = new Date(start);
    const minutes = current.getMinutes();
    const seconds = current.getSeconds();
    if (minutes === 0 && seconds === 0) {
    } else if (minutes < 30 || (minutes === 30 && seconds === 0)) {
        current.setMinutes(30, 0, 0);
    } else {
        current.setHours(current.getHours() + 1);
        current.setMinutes(0, 0, 0);
    }
    while (current < end) {
        const minutes = current.getMinutes();
        if (minutes === 0) {
            const strikes = h12(current);
            const strikeEnd = new Date(current);
            strikeEnd.setSeconds(strikeEnd.getSeconds() + strikes);
            const availableStrikes = Math.min(strikes, Math.floor((end - current) / 1000));
            totalStrikes += availableStrikes;
            current.setMinutes(30, 0, 0);
        } else if (minutes === 30) {
            totalStrikes += 1;
            current.setHours(current.getHours() + 1);
            current.setMinutes(0, 0, 0);
        }
        else{
            if(minutes<30)
                current.setMinutes(30,0,0)
            else {
                current.setHours(current.getHours()+1)
                current.setMinutes(0,0,0)
            }
        }
        if(current>=end){break}

    }return totalStrikes;
}