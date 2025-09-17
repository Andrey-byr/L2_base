function bingo(ticket, win){
    return (ticket.map(([b,num])=>{return b.split('').some(char=>char.charCodeAt(0)===num)}).filter(Boolean).length)>=win?'Winner!':'Loser!'
    }