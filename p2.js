function ipv4Parser(ip, mask){
const masIp=ip.split(".").map(Number)
const masMask=mask.split(".").map(Number)

let network=[]
let host=[]
for(let i=0;i<masIp.length;i++){
network.push(masIp[i]&masMask[i])
host.push(masIp[i] & (255 - masMask[i]))
}
return [network.join('.'),host.join('.')]
}