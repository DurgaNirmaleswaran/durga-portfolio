import fs from 'node:fs'

const files = ['index.html', 'src/data/portfolio.js']
let failed = false

for (const file of files) {
  const text = fs.readFileSync(file, 'utf8')
  if (text.includes('https://github.com/"') || text.includes("https://github.com/'")) {
    console.error(`Found generic GitHub root link in ${file}`)
    failed = true
  }
}

if (failed) process.exit(1)
console.log('No obvious placeholder root links found.')
