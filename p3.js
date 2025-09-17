function whatCentury(year)
{
    const num=Math.ceil(year/100) 
    return num+(Math.floor(num/10)==1?'th':num%10==1?'st':num%10==2?'nd':num%10==3?'rd':'th')
}