// SecLynx activity reports | Node.js 22+ | No network or dependencies.
// Usage: node verify-report.mjs report.json trusted-key.json owner/repository 2026-12
// Keep a separate, previously trusted copy of the public key JSON from
// https://security.rookzo.com/report-key?id=KEY_ID. Compare its id out of band.
// Never trust a key or URL just because it arrived with a report.
// This checks authenticity under that key, not the truth or freshness of
// observations. A compromised signing service could still sign false data.
import {readFileSync,statSync} from 'node:fs'
import {createHash,createPublicKey,verify} from 'node:crypto'
import assert from 'node:assert/strict'
function read(path,max) {
  const file=statSync(path)
  assert(file.isFile() && file.size<=max)
  return JSON.parse(readFileSync(path,'utf8'))
}
function bytes(s) {
  assert.equal(typeof s,'string')
  const data=Buffer.from(s,'base64url')
  assert(data.length && data.toString('base64url')===s)
  return data
}
try {
  assert.equal(process.argv.length,6)
  const [reportFile,keyFile,repository,period]=process.argv.slice(2)
  const doc=read(reportFile,250000), trusted=read(keyFile,4096)
  const der=bytes(trusted.public_key), signature=bytes(doc.signature)
  const id=createHash('sha256').update(der).digest('base64url')
  assert.equal(doc.algorithm,'ES256')
  assert.equal(trusted.algorithm,doc.algorithm)
  assert.equal(trusted.id,id)
  assert.equal(doc.key_id,id)
  const key=createPublicKey({key:der,type:'spki',format:'der'})
  assert.equal(key.asymmetricKeyType,'ec')
  assert.equal(key.asymmetricKeyDetails.namedCurve,'prime256v1')
  assert.equal(signature.length,64)
  assert.equal(typeof doc.payload,'string')
  assert(verify('sha256',Buffer.from(doc.payload),{key,dsaEncoding:'ieee-p1363'},signature))
  const data=JSON.parse(doc.payload)
  assert.equal(data.schema,'rookzo.activity.v1')
  assert.equal(data.key_id,id)
  assert.equal(data.repository,repository)
  assert.equal(data.period,period)
  assert.equal(data.period,doc.period)
  assert.equal(data.issued,doc.issued)
  assert(Number.isSafeInteger(data.issued) && data.issued>0)
  console.log('Valid signature. Matched repository and period. Issued',new Date(data.issued*1000).toISOString(),'Key ID',id)
} catch {
  console.error('Unverified. Check report, trusted key, repository and period.')
  process.exitCode=1
}
