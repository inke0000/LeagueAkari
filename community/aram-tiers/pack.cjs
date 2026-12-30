const fs=require('fs'),crypto=require('crypto'),assert=require('assert')
const hash=b=>crypto.createHash('sha256').update(b).digest('hex')
const b=fs.readFileSync(process.argv[2])
assert.equal(hash(b),'37a079031f06fdd9b928a43ea7b1c5f82d62570be00cbd5831d2a1730cdbddd9')
const header=JSON.parse(b.toString('utf8',16,16+b.readUInt32LE(12)))
const data=b.subarray(8+b.readUInt32LE(4)),f=header.files.out.files.main.files['main.js']
const old=data.subarray(+f.offset,+f.offset+f.size).toString()
const anchor='this.state=new Vm(this._leagueClient.data,'
assert.equal(old.split(anchor).length,2)
const src=old.replace(anchor,'akariBenchLabels151(this._leagueClient),'+anchor)+'\n'+fs.readFileSync('../../src/main/shards/auto-select/bench-tiers.js','utf8').split('export ')[1].replaceAll('\r\n','\n')
new (require('vm').Script)(src)
const m=Buffer.from(src), blockSize=4194304,blocks=[]
for(let i=0;i<m.length;i+=blockSize)blocks.push(hash(m.subarray(i,i+blockSize)))
Object.assign(f,{offset:String(data.length),size:m.length,integrity:{algorithm:'SHA256',hash:hash(m),blockSize,blocks}})
const h=Buffer.from(JSON.stringify(header)),size=(h.length+3)&~3, prefix=Buffer.alloc(16+size)
;[4,size+8,size+4,h.length].forEach((v,i)=>prefix.writeUInt32LE(v,4*i))
h.copy(prefix,16)
fs.writeFileSync(process.argv[3],Buffer.concat([prefix,data,m]))
console.log(hash(m))
