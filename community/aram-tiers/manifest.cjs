const fs=require('fs'),crypto=require('crypto'),assert=require('assert')
const dir=process.argv[2]
function manifest(folder){
 const archive=fs.readFileSync(folder+'/resources/app.asar')
 const header=archive.subarray(16,16+archive.readUInt32LE(12))
 JSON.parse(header.toString())
 return Buffer.from(JSON.stringify([{file:'resources\\app.asar',alg:'SHA256',value:crypto.createHash('sha256').update(header).digest('hex')}]))
}
const exe=fs.readFileSync(dir+'/LeagueAkari.exe'),old=manifest(dir),updated=manifest('Akari-Tier')
const offset=exe.indexOf(old)
assert(offset>0 && offset===exe.lastIndexOf(old) && old.length===updated.length)
updated.copy(exe,offset)
fs.writeFileSync('Akari-Tier/LeagueAkari.exe',exe)
